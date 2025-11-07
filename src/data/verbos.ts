export type ClassificacaoVerbo =
  | "transitivo direto"
  | "transitivo indireto"
  | "bitransitivo"
  | "intransitivo"
  | "de ligação"
  | "pronominal";

export interface RegenciaVerbal {
  verbo: string;
  regencia: string;
  classificacao: ClassificacaoVerbo;
  preposicoes?: string[];
  exemplos: string[];
  observacoes?: string;
  fontes?: string[];
  slug: string;
}

export const verbos: RegenciaVerbal[] = [
  {
    verbo: "assistir",
    regencia: "Exige a preposição “a” quando significa presenciar.",
    classificacao: "transitivo indireto",
    preposicoes: ["a"],
    exemplos: ["Assistimos ao concerto na praça."],
    observacoes: "Quando significa prestar auxílio, torna-se transitivo direto.",
    fontes: ["Cegalla, 2020"],
    slug: "assistir",
  },
  {
    verbo: "aspirar",
    regencia: "Pode ser transitivo direto (inspirar) ou indireto (almejar algo).",
    classificacao: "bitransitivo",
    preposicoes: ["a"],
    exemplos: [
      "Ela aspira a um cargo de liderança.",
      "Aspirei o perfume das flores.",
    ],
    observacoes: "A regência varia conforme o sentido pretendido.",
    slug: "aspirar",
  },
  {
    verbo: "simpatizar",
    regencia: "Necessita da preposição “com”.",
    classificacao: "transitivo indireto",
    preposicoes: ["com"],
    exemplos: ["Sempre simpatizei com pessoas autênticas."],
    slug: "simpatizar",
  },
  {
    verbo: "namorar",
    regencia: "Verbo transitivo direto, não admite preposição.",
    classificacao: "transitivo direto",
    exemplos: ["Ela namora o colega de trabalho há anos."],
    observacoes: "Evitar “namorar com” no padrão culto.",
    slug: "namorar",
  },
  {
    verbo: "ir",
    regencia: "Usado com a preposição “a” para destino e “para” para direção definitiva.",
    classificacao: "intransitivo",
    preposicoes: ["a", "para"],
    exemplos: ["Fui à feira logo cedo.", "Vamos para a praia domingo."],
    slug: "ir",
  },
  {
    verbo: "ser",
    regencia: "Verbo de ligação que conecta sujeito e predicativo.",
    classificacao: "de ligação",
    exemplos: ["O dia será ensolarado."],
    observacoes: "Não expressa ação, apenas estado ou característica.",
    slug: "ser",
  },
  {
    verbo: "lembrar-se",
    regencia: "Na forma pronominal pede preposição “de”.",
    classificacao: "pronominal",
    preposicoes: ["de"],
    exemplos: ["Lembrei-me do conselho da professora."],
    observacoes: "Sem o pronome é transitivo direto: lembrar algo.",
    slug: "lembrar-se",
  },
  {
    verbo: "preferir",
    regencia:
      "Constrói-se com objeto direto para a coisa preferida e objeto indireto introduzido por “a” para o termo comparado.",
    classificacao: "bitransitivo",
    preposicoes: ["a"],
    exemplos: ["Prefiro chá a café pela manhã."],
    slug: "preferir",
  },
  {
    verbo: "implicar",
    regencia:
      "Com sentido de acarretar, é transitivo direto; com sentido de implicar com alguém, usa preposição “com”.",
    classificacao: "bitransitivo",
    preposicoes: ["com"],
    exemplos: [
      "A decisão implica custos elevados.",
      "Ele vive implicando com o irmão.",
    ],
    observacoes: "Identificar o sentido para aplicar a regência correta.",
    slug: "implicar",
  },
  {
    verbo: "obedecer",
    regencia: "Exige a preposição “a”.",
    classificacao: "transitivo indireto",
    preposicoes: ["a"],
    exemplos: ["Obedeça às orientações médicas."],
    slug: "obedecer",
  },
  {
    verbo: "chegar",
    regencia: "Pede preposição “a” diante do destino.",
    classificacao: "intransitivo",
    preposicoes: ["a"],
    exemplos: ["Chegamos à estação ao meio-dia."],
    slug: "chegar",
  },
  {
    verbo: "transformar-se",
    regencia: "Quando pronominal, exige preposição “em”.",
    classificacao: "pronominal",
    preposicoes: ["em"],
    exemplos: ["A lagarta transformou-se em borboleta."],
    slug: "transformar-se",
  },
];
