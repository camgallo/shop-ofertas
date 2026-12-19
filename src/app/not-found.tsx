import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col items-center px-4 py-16 text-center sm:px-6">
      <span className="grid size-16 place-items-center rounded-2xl bg-shopee-soft text-3xl">
        🔎
      </span>
      <h1 className="mt-4 text-2xl font-extrabold">Oferta não encontrada</h1>
      <p className="mt-2 max-w-md text-sm text-muted">
        O produto que você procura pode ter saído do catálogo. Volte para a
        vitrine e confira as ofertas disponíveis.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-xl bg-shopee px-5 py-2.5 text-sm font-bold text-white transition hover:bg-shopee-dark"
      >
        Voltar para a vitrine
      </Link>
    </main>
  );
}
