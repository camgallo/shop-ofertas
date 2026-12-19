import produtosData from "@/data/produtos.json";
import type { OrdemCatalogo, Produto } from "@/types/produto";

/** Catálogo local tipado (fonte única de dados da vitrine) */
export const produtos: Produto[] = produtosData as Produto[];

export function getProdutoBySlug(slug: string): Produto | undefined {
  return produtos.find((p) => p.slug === slug);
}

export function getCategorias(): string[] {
  return Array.from(new Set(produtos.map((p) => p.categoria))).sort((a, b) =>
    a.localeCompare(b, "pt-BR"),
  );
}

export interface CategoriaInfo {
  nome: string;
  slug: string;
  quantidade: number;
}

/** "Casa & Cozinha" -> "casa-cozinha"; "Eletrodomésticos" -> "eletrodomesticos" */
export function slugifyCategoria(nome: string): string {
  return normalizarTexto(nome)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getCategoriasComSlug(): CategoriaInfo[] {
  return getCategorias().map((nome) => ({
    nome,
    slug: slugifyCategoria(nome),
    quantidade: produtos.filter((produto) => produto.categoria === nome).length,
  }));
}

export function getCategoriaBySlug(slug: string): CategoriaInfo | undefined {
  return getCategoriasComSlug().find((categoria) => categoria.slug === slug);
}

export function getProdutosPorCategoria(nome: string): Produto[] {
  return produtos.filter((produto) => produto.categoria === nome);
}

export function getUrlCategoria(nome: string): string {
  return `/categoria/${slugifyCategoria(nome)}/`;
}

export function getProdutosRelacionados(produto: Produto, limite = 4): Produto[] {
  return produtos
    .filter((p) => p.slug !== produto.slug && p.categoria === produto.categoria)
    .sort((a, b) => {
      // Maior desconto primeiro
      const diferencaDesconto = calcularDesconto(b) - calcularDesconto(a);
      if (diferencaDesconto !== 0) return diferencaDesconto;

      // Empate: destaque e depois mais vendidos
      if (a.destaque !== b.destaque) return a.destaque ? -1 : 1;
      return b.vendidos - a.vendidos;
    })
    .slice(0, limite);
}

export function formatarPreco(valor: number): string {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function calcularDesconto(produto: Produto): number {
  if (!produto.precoAntigo || produto.precoAntigo <= produto.preco) return 0;
  return Math.round((1 - produto.preco / produto.precoAntigo) * 100);
}

export function formatarVendidos(qtd: number): string {
  if (qtd >= 1000) {
    return `${(qtd / 1000).toLocaleString("pt-BR", {
      maximumFractionDigits: 1,
    })} mil vendidos`;
  }
  return `${qtd} vendidos`;
}

/** Remove acentos e normaliza para busca "tenis" encontrar "Tênis" */
export function normalizarTexto(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function ordenarProdutos(lista: Produto[], ordem: OrdemCatalogo): Produto[] {
  const copia = [...lista];
  switch (ordem) {
    case "menor-preco":
      return copia.sort((a, b) => a.preco - b.preco);
    case "maior-desconto":
      return copia.sort((a, b) => calcularDesconto(b) - calcularDesconto(a));
    case "novidades":
      return copia.sort((a, b) => b.criadoEm.localeCompare(a.criadoEm));
    case "relevancia":
    default:
      return copia.sort((a, b) => {
        if (a.destaque !== b.destaque) return a.destaque ? -1 : 1;
        return b.vendidos - a.vendidos;
      });
  }
}

/** Produtos com maior desconto para a prateleira "Ofertas do Dia" */
export function getOfertasDoDia(limite = 6): Produto[] {
  return [...produtos]
    .filter((p) => calcularDesconto(p) > 0)
    .sort((a, b) => calcularDesconto(b) - calcularDesconto(a))
    .slice(0, limite);
}
