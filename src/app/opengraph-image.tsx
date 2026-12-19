import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/site";

export const alt = "Vitrine de Ofertas — ofertas e promoções com desconto";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background:
            "linear-gradient(135deg, #ee4d2d 0%, #f2542d 55%, #ff7337 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "68px",
              height: "68px",
              borderRadius: "20px",
              background: "rgba(255,255,255,0.18)",
              fontSize: "24px",
              fontWeight: 800,
              marginRight: "20px",
            }}
          >
            VO
          </div>
          <div style={{ display: "flex", fontSize: "36px", fontWeight: 700 }}>
            {SITE_NAME}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: "74px",
              fontWeight: 800,
              lineHeight: 1.08,
              maxWidth: "1000px",
            }}
          >
            Os melhores achados, com link direto para a loja.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "30px",
              marginTop: "22px",
              opacity: 0.92,
            }}
          >
            Ofertas selecionadas com desconto em beleza, casa, games e mais.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "24px",
            opacity: 0.9,
          }}
        >
          <div style={{ display: "flex" }}>shop-ofertas.pages.dev</div>
          <div
            style={{
              display: "flex",
              background: "rgba(255,255,255,0.18)",
              borderRadius: "999px",
              padding: "10px 24px",
              fontWeight: 700,
            }}
          >
            Até 78% off
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
