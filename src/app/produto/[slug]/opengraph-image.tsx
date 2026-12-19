import { ImageResponse } from "next/og";
import {
  calcularDesconto,
  formatarPreco,
  getProdutoBySlug,
  produtos,
} from "@/lib/produtos";
import { SITE_NAME, truncarDescricao } from "@/lib/site";

export const alt = "Oferta na Vitrine de Ofertas";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export const dynamicParams = false;

export function generateStaticParams() {
  return produtos.map((produto) => ({ slug: produto.slug }));
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const produto = getProdutoBySlug(slug);

  if (!produto) {
    return new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#ee4d2d",
            color: "#ffffff",
            fontSize: "56px",
            fontWeight: 800,
          }}
        >
          {SITE_NAME}
        </div>
      ),
      { ...size },
    );
  }

  const desconto = calcularDesconto(produto);
  const preco = formatarPreco(produto.preco).replace(/\u00a0/g, " ");
  const precoAntigo = produto.precoAntigo
    ? formatarPreco(produto.precoAntigo).replace(/\u00a0/g, " ")
    : null;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px",
          background: "#fff7f4",
          color: "#1f2937",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "56px",
                height: "56px",
                borderRadius: "16px",
                background: "#ee4d2d",
                color: "#ffffff",
                fontSize: "20px",
                fontWeight: 800,
                marginRight: "16px",
              }}
            >
              VO
            </div>
            <div style={{ display: "flex", fontSize: "30px", fontWeight: 700 }}>
              {SITE_NAME}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              background: "#fff1ee",
              color: "#ee4d2d",
              borderRadius: "999px",
              padding: "10px 22px",
              fontSize: "24px",
              fontWeight: 700,
            }}
          >
            {produto.categoria}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: "54px",
              fontWeight: 800,
              lineHeight: 1.15,
              maxWidth: "1080px",
            }}
          >
            {truncarDescricao(produto.nome, 118)}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginTop: "26px",
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: "68px",
                fontWeight: 800,
                color: "#ee4d2d",
                marginRight: "20px",
              }}
            >
              {preco}
            </div>
            {precoAntigo && (
              <div
                style={{
                  display: "flex",
                  fontSize: "32px",
                  color: "#6b7280",
                  textDecoration: "line-through",
                  marginRight: "20px",
                }}
              >
                {precoAntigo}
              </div>
            )}
            {desconto > 0 && (
              <div
                style={{
                  display: "flex",
                  background: "#ee4d2d",
                  color: "#ffffff",
                  borderRadius: "14px",
                  padding: "10px 20px",
                  fontSize: "30px",
                  fontWeight: 700,
                }}
              >
                -{desconto}%
              </div>
            )}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "24px",
            color: "#6b7280",
          }}
        >
          <div style={{ display: "flex" }}>Oferta na {produto.loja}</div>
          <div style={{ display: "flex" }}>shop-ofertas.pages.dev</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
