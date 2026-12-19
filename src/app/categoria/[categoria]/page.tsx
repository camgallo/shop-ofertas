import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CategoryChips } from "@/components/CategoryChips";
import { ProductGrid } from "@/components/ProductGrid";
import { getCategoriaSeo } from "@/lib/categorias";
import {
  getCategoriaBySlug,
  getCategoriasComSlug,
  getProdutosPorCategoria,
  ordenarProdutos,
} from "@/lib/produtos";
import {
  SITE_NAME,
  breadcrumbJsonLd,
  jsonLd,
  truncarDescricao,
  urlAbsoluta,
} from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getCategoriasComSlug().map((categoria) => ({
    categoria: categoria.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categoria: string }>;
}): Promise<Metadata> {
  const { categoria: slug } = await params;
  const categoria = getCategoriaBySlug(slug);

  if (!categoria) {
    return { title: "Categoria não encontrada" };
  }

  const seo = getCategoriaSeo(categoria.nome);
  const descricao = truncarDescricao(seo.descricao);
  const url = `/categoria/${categoria.slug}/`;

  return {
    title: seo.titulo,
    description: descricao,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      url,
      siteName: SITE_NAME,
      title: seo.titulo,
      description: descricao,
    },
    twitter: {
      card: "summary_large_image",
      title: seo.titulo,
      description: descricao,
    },
  };
}

export default async function CategoriaPage({
  params,
}: {
  params: Promise<{ categoria: string }>;
}) {
  const { categoria: slug } = await params;
  const categoria = getCategoriaBySlug(slug);

  if (!categoria) {
    notFound();
  }

  const seo = getCategoriaSeo(categoria.nome);
  const categorias = getCategoriasComSlug();
  const produtosCategoria = ordenarProdutos(
    getProdutosPorCategoria(categoria.nome),
    "relevancia",
  );
  const url = `/categoria/${categoria.slug}/`;

  const jsonLdCategoria = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: seo.titulo,
      description: seo.descricao,
      url: urlAbsoluta(url),
      inLanguage: "pt-BR",
      isPartOf: { "@type": "WebSite", name: SITE_NAME, url: urlAbsoluta("/") },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: produtosCategoria.length,
        itemListElement: produtosCategoria.map((produto, indice) => ({
          "@type": "ListItem",
          position: indice + 1,
          url: urlAbsoluta(`/produto/${produto.slug}/`),
          name: produto.nome,
        })),
      },
    },
    breadcrumbJsonLd([
      { nome: "Início", url: "/" },
      { nome: categoria.nome, url },
    ]),
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(jsonLdCategoria) }}
      />

      <nav
        aria-label="Você está aqui"
        className="flex flex-wrap items-center gap-1.5 text-xs text-muted"
      >
        <Link href="/" className="font-semibold hover:text-shopee">
          Início
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-ink">{categoria.nome}</span>
      </nav>

      <header className="mt-3 max-w-2xl">
        <span className="inline-flex rounded-full bg-shopee-soft px-2.5 py-1 text-[11px] font-bold text-shopee">
          {produtosCategoria.length}{" "}
          {produtosCategoria.length === 1 ? "oferta" : "ofertas"} nesta categoria
        </span>
        <h1 className="mt-2 text-2xl font-extrabold leading-tight sm:text-3xl">
          {seo.titulo}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {seo.introducao}
        </p>
      </header>

      <div className="mt-5">
        <CategoryChips categorias={categorias} ativa={categoria.nome} />
      </div>

      <div className="mt-6">
        <ProductGrid produtos={produtosCategoria} />
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm font-bold">
        <Link href="/#catalogo" className="text-shopee hover:underline">
          Ver todas as ofertas
        </Link>
        <Link href="/" className="text-muted hover:text-shopee">
          Voltar para a vitrine
        </Link>
      </div>
    </main>
  );
}
