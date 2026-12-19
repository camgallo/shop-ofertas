import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Vitrine de Ofertas | Achados e promoções",
    template: "%s | Vitrine de Ofertas",
  },
  description:
    "Vitrine estática de ofertas: encontre produtos com desconto e vá direto para a loja oficial.",
};

export const viewport: Viewport = {
  themeColor: "#ee4d2d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
