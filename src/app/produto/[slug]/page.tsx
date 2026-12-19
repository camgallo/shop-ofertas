import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { OfferButton } from "@/components/OfferButton";
import { ProductGrid } from "@/components/ProductGrid";
import {
  calcularDesconto,
  formatarPreco,
  formatarVendidos,
  getProdutoBySlug,
  getProdutosRelacionados,
  getUrlCategoria,
  produtos,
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
  return produtos.map((produto) => ({ slug: produto.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const produto = getProdutoBySlug(slug);

  if (!produto) {
    return { title: "Produto não encontrado" };
  }

  const descricao = truncarDescricao(produto.descricao);
  const url = `/produto/${produto.slug}/`;

  return {
    title: produto.nome,
    description: descricao,
    keywords: produto.tags,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      url,
      siteName: SITE_NAME,
      title: produto.nome,
      description: descricao,
    },
    twitter: {
      card: "summary_large_image",
      title: produto.nome,
      description: descricao,
    },
  };
}

export default async function ProdutoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const produto = getProdutoBySlug(slug);

  if (!produto) {
    notFound();
  }

  const desconto = calcularDesconto(produto);
  const relacionados = getProdutosRelacionados(produto);
  const parcela = produto.preco / 3;
  const jsonLdProduto = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: produto.nome,
      description: produto.descricao,
      image: [urlAbsoluta(produto.imagem)],
      sku: produto.id,
      category: produto.categoria,
      offers: {
        "@type": "Offer",
        url: produto.urlOferta,
        priceCurrency: "BRL",
        price: produto.preco.toFixed(2),
        availability: "https://schema.org/InStock",
        itemCondition: "https://schema.org/NewCondition",
        seller: { "@type": "Organization", name: produto.loja },
      },
    },
    breadcrumbJsonLd([
      { nome: "Início", url: "/" },
      { nome: produto.categoria, url: getUrlCategoria(produto.categoria) },
      { nome: produto.nome, url: `/produto/${produto.slug}/` },
    ]),
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(jsonLdProduto) }}
      />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs">
        <nav
          aria-label="Você está aqui"
          className="flex min-w-0 flex-wrap items-center gap-1.5 text-muted"
        >
          <Link href="/" className="font-semibold hover:text-shopee">
            Início
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href={getUrlCategoria(produto.categoria)}
            className="font-semibold hover:text-shopee"
          >
            {produto.categoria}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="line-clamp-1 text-ink">{produto.nome}</span>
        </nav>

        <Link
          href="/"
          className="ml-auto inline-flex shrink-0 items-center gap-1 font-bold text-shopee hover:underline"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-3.5"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
          Voltar para a vitrine
        </Link>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-card">
          <div className="relative aspect-square bg-shopee-soft">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={produto.imagem}
              alt={produto.nome}
              width={800}
              height={800}
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
            {desconto > 0 && (
              <span className="absolute left-3 top-3 rounded-lg bg-shopee px-2 py-1 text-sm font-extrabold text-white shadow-sm">
                -{desconto}%
              </span>
            )}
            <span className="absolute bottom-3 left-3 rounded-lg bg-black/55 px-2 py-1 text-xs font-semibold text-white backdrop-blur-sm">
              {produto.loja}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-4 rounded-2xl border border-black/5 bg-white p-4 shadow-card sm:p-6">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
            <span className="rounded-full bg-shopee-soft px-2.5 py-1 text-shopee">
              {produto.categoria}
            </span>
            <span className="rounded-full bg-black/5 px-2.5 py-1 text-muted">
              Vendido por {produto.loja}
            </span>
          </div>

          <h1 className="text-xl font-extrabold leading-snug sm:text-2xl">
            {produto.nome}
          </h1>

          <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
            <span className="flex items-center gap-1 font-semibold text-amber-600">
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="size-4"
              >
                <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5Z" />
              </svg>
              {produto.avaliacao.toFixed(1)}
            </span>
            <span aria-hidden="true">·</span>
            <span>{formatarVendidos(produto.vendidos)}</span>
          </div>

          <div className="rounded-2xl bg-shopee-soft/70 p-4">
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="text-3xl font-extrabold text-shopee">
                {formatarPreco(produto.preco)}
              </span>
              {produto.precoAntigo && (
                <span className="text-sm text-muted line-through">
                  {formatarPreco(produto.precoAntigo)}
                </span>
              )}
              {desconto > 0 && (
                <span className="rounded-md bg-shopee px-1.5 py-0.5 text-xs font-extrabold text-white">
                  -{desconto}%
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-muted">
              ou 3x de {formatarPreco(parcela)} sem juros
            </p>
          </div>

          <OfferButton
            href={produto.urlOferta}
            produto={produto.nome}
            className="w-full py-3 text-base shadow-float"
          />
          <p className="text-center text-[11px] text-muted">
            Você será redirecionado para {produto.loja} em uma nova aba.
          </p>

          <div className="border-t border-black/5 pt-4">
            <h2 className="text-sm font-bold">Descrição</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              {produto.descricao}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {produto.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-canvas px-2.5 py-1 text-[11px] font-medium text-muted"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {relacionados.length > 0 && (
        <section className="mt-8">
          <h2 className="text-lg font-extrabold">Você também pode gostar</h2>
          <ProductGrid produtos={relacionados} />
        </section>
      )}

    </main>
  );
}
