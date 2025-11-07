import type { RegenciaVerbal } from "../data/verbos";

type SelecionarVerbo = (verbo: RegenciaVerbal) => void;

const resumoMaximo = 140;

export function renderListaVerbos(
  container: HTMLElement,
  itens: RegenciaVerbal[],
  aoSelecionar: SelecionarVerbo
): void {
  container.innerHTML = "";

  if (!itens.length) {
    container.innerHTML = `
      <article class="mensagem-zerada">
        <h3>Nenhum resultado encontrado</h3>
        <p>Tente outro termo ou combine filtros diferentes.</p>
      </article>
    `;
    return;
  }

  const fragment = document.createDocumentFragment();

  itens.forEach((verbo) => {
    const artigo = document.createElement("article");
    artigo.className = "cartao-verbo";

    const titulo = document.createElement("h3");
    titulo.textContent = verbo.verbo;
    titulo.id = `titulo-${verbo.slug}`;

    const etiqueta = document.createElement("span");
    etiqueta.className = "etiqueta";
    etiqueta.textContent = verbo.classificacao;

    const regencia = document.createElement("p");
    regencia.textContent = resumir(verbo.regencia);

    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "btn-detalhes";
    botao.setAttribute("aria-describedby", titulo.id);
    botao.textContent = "Ver detalhes";
    botao.addEventListener("click", () => aoSelecionar(verbo));

    artigo.append(etiqueta, titulo, regencia, botao);
    fragment.appendChild(artigo);
  });

  container.appendChild(fragment);
}

function resumir(texto: string): string {
  if (texto.length <= resumoMaximo) return texto;
  return `${texto.slice(0, resumoMaximo).trim()}…`;
}
