export const SITE_NAME = "Vitrine de Ofertas";

/**
 * URL pública do site. Pode ser sobrescrita no Cloudflare Pages pela
 * variável de ambiente NEXT_PUBLIC_SITE_URL (ex.: domínio próprio).
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://shop-ofertas.pages.dev"
).replace(/\/+$/, "");

export const SITE_TITLE =
  "Vitrine de Ofertas | Ofertas e promoções com desconto";

export const SITE_DESCRIPTION =
  "Ofertas selecionadas com link direto para a loja oficial: beleza, bolsas, casa, eletrodomésticos, esporte e games com desconto. Confira os achados do dia.";

export const SITE_KEYWORDS = [
  "ofertas",
  "promoções",
  "descontos",
  "achados",
  "ofertas do dia",
  "vitrine de ofertas",
  "produtos com desconto",
  "Shopee",
  "comprar online",
];

/** Converte um caminho interno em URL absoluta usando SITE_URL */
export function urlAbsoluta(caminho = "/"): string {
  const caminhoNormalizado = caminho.startsWith("/") ? caminho : `/${caminho}`;
  return `${SITE_URL}${caminhoNormalizado}`;
}

/** Corta textos longos em ~155 caracteres para meta description */
export function truncarDescricao(texto: string, limite = 155): string {
  const limpo = texto.replace(/\s+/g, " ").trim();
  if (limpo.length <= limite) return limpo;

  const corte = limpo.slice(0, limite + 1);
  const ultimoEspaco = corte.lastIndexOf(" ");
  const base = ultimoEspaco > limite * 0.6 ? corte.slice(0, ultimoEspaco) : corte;

  return `${base.trimEnd()}…`;
}

/** Serializa JSON-LD com segurança para uso em <script> */
export function jsonLd(dados: unknown): string {
  return JSON.stringify(dados).replace(/</g, "\\u003c");
}

export function breadcrumbJsonLd(itens: Array<{ nome: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: itens.map((item, indice) => ({
      "@type": "ListItem",
      position: indice + 1,
      name: item.nome,
      item: urlAbsoluta(item.url),
    })),
  };
}
