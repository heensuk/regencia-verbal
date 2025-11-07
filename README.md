# Regência Verbal – Guia Interativo

Guia estático, leve e responsivo criado com Vite + TypeScript para consulta rápida de regências verbais da língua portuguesa. O projeto organiza verbos reais, detalha classificações, preposições, exemplos e observações, além de permitir busca inteligente e filtros combinados.

## Motivação

Professores, estudantes e redatores precisam confirmar rapidamente quais preposições ou construções acompanham cada verbo. A proposta deste site é oferecer uma referência direta, em português, que funcione offline após o primeiro carregamento e que acompanhe rotas compartilháveis para cada verbo.

## Tecnologias

- TypeScript + Vite (sem frameworks pesados)
- HTML semântico com foco em acessibilidade
- CSS moderno e responsivo (sem dependências externas)

## Como executar localmente

```bash
git clone https://github.com/<usuario>/regencia-verbal.git
cd regencia-verbal
npm install
npm run dev
```

O comando `npm run dev` inicia o servidor do Vite. A aplicação fica disponível em `http://localhost:5173`.

### Build de produção

```bash
npm run build
npm run preview
```

O build gera arquivos estáticos em `dist/`, prontos para qualquer servidor.

## Dataset de regências

O arquivo `src/data/verbos.ts` contém:

- Tipos TypeScript `ClassificacaoVerbo` e `RegenciaVerbal`.
- Lista tipada `verbos` com pelo menos 10 verbos reais.
- Campos: `verbo`, `regencia`, `classificacao`, `preposicoes`, `exemplos`, `observacoes`, `fontes` e `slug`.

Adicionar novos verbos é simples: basta inserir objetos válidos no array respeitando o slug (utilizado na URL).

## Busca e filtros

- **Barra de busca** com autocomplete, insensível a acentos.
- **Filtros de classificação**: transitivo direto, transitivo indireto, bitransitivo, intransitivo, de ligação e pronominal. É possível combinar múltiplas opções.
- **Atualização em tempo real**: a lista responde imediatamente às alterações de busca ou filtros.
- **Detalhes compartilháveis**: cada cartão abre um modal com informações completas e gera a rota `?verbo=<slug>` para compartilhamento.

## Capturas de tela

> Substitua os arquivos abaixo por imagens reais após o primeiro deploy.

![Interface desktop](docs/screenshot-desktop.png)
![Interface mobile](docs/screenshot-mobile.png)

## Site publicado

- Repositório: https://github.com/<usuario>/regencia-verbal
- GitHub Pages: https://<usuario>.github.io/regencia-verbal/

## Deploy automático (GitHub Pages)

O workflow em `.github/workflows/deploy.yml`:

1. Faz checkout do repositório.
2. Instala dependências (`npm install`).
3. Executa `npm run build`.
4. Publica o conteúdo de `dist/` no GitHub Pages.

## Licença

Distribuído sob a licença [MIT](./LICENSE).
