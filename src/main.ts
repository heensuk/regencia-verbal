import "./styles/main.css";
import { verbos as verbosBase } from "./data/verbos";
import type { RegenciaVerbal, ClassificacaoVerbo } from "./data/verbos";
import { renderListaVerbos } from "./components/verbList";
import { preencherDetalhe } from "./components/detalheVerbo";

const listaElement = obterElemento<HTMLElement>("#lista-verbos");
const modalDetalhe = obterElemento<HTMLDialogElement>("#modal-detalhe");
const detalheContainer = obterElemento<HTMLElement>("#detalhe-verbo");
const campoBusca = obterElemento<HTMLInputElement>("#busca-verbo");
const datalist = obterElemento<HTMLDataListElement>("#sugestoes-verbo");
const filtrosContainer = obterElemento<HTMLElement>("#filtros-classificacao");
const btnFechar = obterElemento<HTMLButtonElement>("[data-fechar]");

function obterElemento<E extends Element>(seletor: string): E {
  const elemento = document.querySelector<E>(seletor);
  if (!elemento) {
    throw new Error(`Elemento essencial não encontrado: ${seletor}`);
  }
  return elemento;
}

const classificacoes: ClassificacaoVerbo[] = [
  "transitivo direto",
  "transitivo indireto",
  "bitransitivo",
  "intransitivo",
  "de ligação",
  "pronominal",
];

const verbosOrdenados = [...verbosBase].sort((a, b) =>
  a.verbo.localeCompare(b.verbo, "pt-BR")
);
const filtrosSelecionados = new Set<ClassificacaoVerbo>();
let termoBusca = "";

inicializarInterface();

function inicializarInterface(): void {
  renderFiltros();
  preencherSugestoes();
  atualizarLista();
  configurarEventos();
  restaurarDaURL();
}

function configurarEventos(): void {
  campoBusca.addEventListener("input", (event) => {
    const alvo = event.target as HTMLInputElement;
    termoBusca = alvo.value;
    atualizarLista();
  });

  campoBusca.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    const termo = campoBusca.value.trim().toLowerCase();
    if (!termo) return;
    const correspondencia = verbosOrdenados.find(
      (verbo) => verbo.verbo.toLowerCase() === termo
    );
    if (correspondencia) {
      abrirModal(correspondencia);
    }
  });

  filtrosContainer.addEventListener("input", (event) => {
    const alvo = event.target as HTMLInputElement;
    if (!alvo.dataset.classificacao) return;
    const classificacao = alvo.dataset.classificacao as ClassificacaoVerbo;

    if (alvo.checked) filtrosSelecionados.add(classificacao);
    else filtrosSelecionados.delete(classificacao);

    atualizarLista();
  });

  btnFechar.addEventListener("click", fecharModal);

  modalDetalhe.addEventListener("close", () => {
    atualizarParametroURL();
  });

  modalDetalhe.addEventListener("click", (event) => {
    if (event.target === modalDetalhe) fecharModal();
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && modalEstaAberto()) {
      fecharModal();
    }
  });

  window.addEventListener("popstate", () => {
    restaurarDaURL();
  });
}

function renderFiltros(): void {
  filtrosContainer.innerHTML = `
    <legend>Classificações</legend>
  `;

  classificacoes.forEach((classificacao, index) => {
    const id = `filtro-${index}`;
    const wrapper = document.createElement("label");
    wrapper.className = "checkbox-pill";
    wrapper.htmlFor = id;

    const input = document.createElement("input");
    input.type = "checkbox";
    input.id = id;
    input.value = classificacao;
    input.dataset.classificacao = classificacao;

    const span = document.createElement("span");
    span.textContent = classificacao;

    wrapper.append(input, span);
    filtrosContainer.appendChild(wrapper);
  });

  filtrosContainer.addEventListener("change", (event) => {
    const alvo = event.target as HTMLInputElement;
    if (!alvo.closest(".checkbox-pill")) return;
    const label = alvo.closest(".checkbox-pill");
    if (!label) return;
    label.classList.toggle("selecionado", alvo.checked);
  });
}

function preencherSugestoes(): void {
  const fragment = document.createDocumentFragment();
  verbosOrdenados.forEach((verbo) => {
    const option = document.createElement("option");
    option.value = verbo.verbo;
    fragment.appendChild(option);
  });
  datalist.innerHTML = "";
  datalist.appendChild(fragment);
}

function atualizarLista(): void {
  const filtrados = filtrarVerbos();
  renderListaVerbos(listaElement, filtrados, (verbo) => abrirModal(verbo));
}

function filtrarVerbos(): RegenciaVerbal[] {
  const termoNormalizado = normalizar(termoBusca);
  return verbosOrdenados.filter((verbo) => {
    const atendeFiltroClassificacao =
      !filtrosSelecionados.size ||
      filtrosSelecionados.has(verbo.classificacao);

    const camposParaBusca = [
      verbo.verbo,
      verbo.regencia,
      verbo.observacoes ?? "",
      verbo.exemplos.join(" "),
    ];
    const correspondeBusca = camposParaBusca.some((campo) =>
      normalizar(campo).includes(termoNormalizado)
    );

    return atendeFiltroClassificacao && correspondeBusca;
  });
}

function abrirModal(verbo: RegenciaVerbal): void {
  preencherDetalhe(detalheContainer, verbo);
  atualizarParametroURL(verbo.slug);

  if (modalDetalhe.showModal) {
    modalDetalhe.showModal();
  } else {
    modalDetalhe.setAttribute("open", "true");
  }

  const botaoFechar = modalDetalhe.querySelector<HTMLButtonElement>(
    "[data-fechar]"
  );
  botaoFechar?.focus();
}

function fecharModal(): void {
  if (modalDetalhe.open) modalDetalhe.close();
  modalDetalhe.removeAttribute("open");
  atualizarParametroURL();
}

function restaurarDaURL(): void {
  const url = new URL(window.location.href);
  const slug = url.searchParams.get("verbo");

  if (!slug) {
    if (modalEstaAberto()) fecharModal();
    return;
  }

  const verbo = verbosOrdenados.find((item) => item.slug === slug);
  if (!verbo) return;
  abrirModal(verbo);
}

function atualizarParametroURL(slug?: string): void {
  const url = new URL(window.location.href);

  if (slug) {
    url.searchParams.set("verbo", slug);
  } else {
    url.searchParams.delete("verbo");
  }

  window.history.replaceState({}, "", url);
}

function modalEstaAberto(): boolean {
  return modalDetalhe.open;
}

function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}
