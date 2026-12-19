import type { Metadata } from "next";
import { Catalogo } from "@/components/Catalogo";
import { DealsShelf } from "@/components/DealsShelf";
import { MobileNav } from "@/components/MobileNav";
import { calcularDesconto, produtos } from "@/lib/produtos";
import {
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_NAME,
  SITE_TITLE,
  jsonLd,
  urlAbsoluta,
} from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: SITE_TITLE },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export default function HomePage() {
  const maiorDesconto = Math.max(...produtos.map(calcularDesconto));
  const jsonLdHome = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_NAME,
      url: urlAbsoluta("/"),
      description: SITE_DESCRIPTION,
      inLanguage: "pt-BR",
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Ofertas em destaque",
      numberOfItems: produtos.length,
      itemListElement: produtos.map((produto, indice) => ({
        "@type": "ListItem",
        position: indice + 1,
        url: urlAbsoluta(`/produto/${produto.slug}/`),
        name: produto.nome,
      })),
    },
  ];

  return (
    <>
      <main id="inicio" className="scroll-mt-16 pb-24 md:pb-10">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(jsonLdHome) }}
        />
        <section className="relative overflow-hidden bg-gradient-to-br from-shopee via-[#f2542d] to-[#ff7337] text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-white/10 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 left-1/3 size-72 rounded-full bg-black/10 blur-3xl"
          />

          <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider ring-1 ring-white/25">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-3.5"
                >
                  <path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2Z" />
                </svg>
                Ofertas selecionadas
              </span>

              <a
                href="#ofertas"
                aria-label="Ir para Ofertas do Dia"
                title="Ir para Ofertas do Dia"
                className="group grid size-8 shrink-0 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/25 transition hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5"
                >
                  <path d="M12 19V5" />
                  <path d="m6 11 6-6 6 6" />
                </svg>
              </a>
            </div>

            <h1 className="mt-3 max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              Os melhores achados, com link direto para a loja.
            </h1>
            <p className="mt-2 max-w-xl text-sm text-white/85 sm:text-base">
              Vitrine rápida e sem carrinho: encontre o produto, confira o preço
              e finalize direto no site oficial da loja.
            </p>

            <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
              <span className="rounded-full bg-white/15 px-3 py-1.5 ring-1 ring-white/20">
                {produtos.length} ofertas no catálogo
              </span>
              <span className="rounded-full bg-white/15 px-3 py-1.5 ring-1 ring-white/20">
                Até {maiorDesconto}% de desconto
              </span>
            </div>
          </div>
        </section>

        <section
          id="ofertas"
          className="mx-auto mt-6 max-w-7xl scroll-mt-24 px-4 sm:px-6"
        >
          <div className="rounded-2xl bg-white p-3 shadow-card sm:p-4">
            <div className="mb-3 flex items-end justify-between gap-3 px-1">
              <div>
                <h2 className="flex items-center gap-1.5 text-lg font-extrabold sm:text-xl">
                  <span aria-hidden="true" className="text-shopee">
                    ⚡
                  </span>
                  Ofertas do Dia
                </h2>
                <p className="text-xs text-muted">
                  Maiores descontos selecionados para você
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-shopee-soft px-2.5 py-1 text-[11px] font-bold text-shopee">
                até {maiorDesconto}% off
              </span>
            </div>

            <DealsShelf />
          </div>
        </section>

        <div className="mt-8">
          <Catalogo produtos={produtos} />
        </div>
      </main>

      <MobileNav />
    </>
  );
}
