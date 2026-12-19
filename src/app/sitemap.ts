import type { MetadataRoute } from "next";
import { getCategoriasComSlug, produtos } from "@/lib/produtos";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const agora = new Date();

  const categorias = getCategoriasComSlug().map((categoria) => ({
    url: `${SITE_URL}/categoria/${categoria.slug}/`,
    lastModified: agora,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const paginasProduto = produtos.map((produto) => ({
    url: `${SITE_URL}/produto/${produto.slug}/`,
    lastModified: new Date(`${produto.criadoEm}T12:00:00-03:00`),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: `${SITE_URL}/`,
      lastModified: agora,
      changeFrequency: "daily",
      priority: 1,
    },
    ...categorias,
    ...paginasProduto,
  ];
}
