# Vitrine de Ofertas

Loja virtual estilo **vitrine** (inspirada na Shopee), feita com **Next.js 16 + TypeScript + Tailwind CSS 4** e exportação **100% estática** (`output: "export"`).

Em vez de carrinho e checkout, cada produto tem o botão **"Ver oferta"**, que abre a URL da loja externa em uma nova aba com `target="_blank"` e `rel="noopener noreferrer"`.

## Funcionalidades

- Home com hero "Ofertas do Dia" e prateleira horizontal de maiores descontos.
- Catálogo com busca (sem acentos), filtro por categoria e ordenação (relevância, menor preço, maior desconto, novidades).
- Grade responsiva: 2 colunas no mobile, até 5 no desktop.
- Barra de navegação inferior no mobile (Início, Ofertas, Categorias, Buscar).
- Página de produto gerada estaticamente por slug, com descrição, preço, parcelamento, avaliação e produtos relacionados.
- Imagens locais em SVG ilustrativos — um por produto, em `public/produtos/`.
- Pronto para hospedagem estática (Cloudflare Pages, GitHub Pages, Netlify etc.).

## Estrutura

```
src/
├─ app/
│  ├─ layout.tsx              # Layout global (header, footer, metadados)
│  ├─ page.tsx                # Home: hero + Ofertas do Dia + catálogo
│  ├─ globals.css             # Tema Tailwind (paleta laranja Shopee)
│  ├─ icon.svg                # Favicon
│  ├─ not-found.tsx           # Página 404
│  └─ produto/[slug]/page.tsx # Página estática de cada produto
├─ components/
│  ├─ Catalogo.tsx            # Busca/filtro/ordenação (client component)
│  ├─ DealsShelf.tsx          # Prateleira "Ofertas do Dia"
│  ├─ EmptyState.tsx          # Estado vazio da busca
│  ├─ Footer.tsx
│  ├─ Header.tsx
│  ├─ MobileNav.tsx           # Navegação inferior mobile
│  ├─ OfferButton.tsx         # Botão "Ver oferta" (link externo)
│  ├─ ProductCard.tsx
│  └─ ProductGrid.tsx
├─ data/produtos.json         # Catálogo (fonte única de dados)
├─ lib/produtos.ts            # Leitura, busca, ordenação e formatação
├─ public/produtos/*.svg      # Imagens locais dos produtos
└─ types/produto.ts           # Tipo Produto
```

## Como rodar localmente

Pré-requisitos: Node.js 20+ e npm.

```bash
cd src
npm install
npm run dev
```

Abra <http://localhost:3000>.

Para validar a versão estática:

```bash
npm run build
npx serve out
```

O build gera a pasta `src/out/` com todo o site pronto para publicar.

## Como adicionar um produto

1. Coloque a imagem em `public/produtos/` (ex.: `public/produtos/meu-produto.jpg`).
2. Adicione um objeto no final de `src/data/produtos.json`:

```json
{
  "id": "p013",
  "slug": "meu-produto",
  "nome": "Nome do produto",
  "descricao": "Descrição curta do produto.",
  "preco": 99.9,
  "precoAntigo": 149.9,
  "imagem": "/produtos/meu-produto.jpg",
  "categoria": "Eletrônicos",
  "loja": "Shopee",
  "urlOferta": "https://www.shopee.com.br/produto/...",
  "destaque": false,
  "vendidos": 1200,
  "avaliacao": 4.8,
  "tags": ["palavra", "chave"],
  "criadoEm": "2026-12-17"
}
```

| Campo | Obrigatório | Descrição |
|---|---|---|
| `id` | sim | Identificador único |
| `slug` | sim | URL amigável (sem espaços/acentos) |
| `nome` | sim | Nome exibido |
| `descricao` | sim | Texto da página do produto |
| `preco` | sim | Preço atual (número, em BRL) |
| `precoAntigo` | não | Preço riscado; gera o selo de desconto |
| `imagem` | sim | Caminho local (`/produtos/...`) ou URL absoluta |
| `categoria` | sim | Usada nos chips de filtro |
| `loja` | sim | Nome da loja de destino |
| `urlOferta` | sim | URL externa da oferta |
| `destaque` | sim | Prioriza o produto na ordenação "Relevância" |
| `vendidos` | sim | Prova social exibida no card |
| `avaliacao` | sim | Nota de 0 a 5 |
| `tags` | sim | Palavras-chave para a busca |
| `criadoEm` | sim | Data ISO usada em "Novidades" |

> O campo `urlOferta` usa os links de afiliado da Shopee informados em `docs/01.md`. Para trocar um destino, edite o link no `produtos.json`.

## Deploy (quando decidir)

Como o projeto é estático, em uma hospedagem como **Cloudflare Pages**:

- Build command: `npm run build`
- Build output directory: `out`
- Root directory: `src` (se o repositório mantiver a pasta `src`)

Nenhuma variável de ambiente ou chave de API é necessária.

## Observações

- Não há carrinho, checkout, banco de dados ou autenticação.
- O catálogo é local: para volumes pequenos/médios, editar `produtos.json` é suficiente.
- Preços e disponibilidade são de responsabilidade das lojas de destino.
