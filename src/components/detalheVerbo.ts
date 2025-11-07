import type { RegenciaVerbal } from "../data/verbos";

export function preencherDetalhe(
  container: HTMLElement,
  verbo: RegenciaVerbal
): void {
  container.innerHTML = `
    <article class="detalhe">
      <span class="etiqueta">${verbo.classificacao}</span>
      <h2 id="titulo-detalhe">${verbo.verbo}</h2>
      <p>${verbo.regencia}</p>

      ${renderLista("Preposições preferenciais", verbo.preposicoes)}
      ${renderLista("Exemplos de uso", verbo.exemplos)}

      ${verbo.observacoes ? `<p class="observacao">${verbo.observacoes}</p>` : ""}
      ${
        verbo.fontes
          ? `<div>
              <strong>Fontes</strong>
              ${renderLista("", verbo.fontes)}
            </div>`
          : ""
      }
    </article>
  `;
}

function renderLista(titulo: string, itens?: string[]): string {
  if (!itens || !itens.length) return "";
  const lista = itens.map((item) => `<li>${item}</li>`).join("");

  return `
    <div>
      ${titulo ? `<strong>${titulo}</strong>` : ""}
      <ul class="lista-info">${lista}</ul>
    </div>
  `;
}
