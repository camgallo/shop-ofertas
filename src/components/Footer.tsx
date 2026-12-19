import Link from "next/link";
import { getCategoriasComSlug } from "@/lib/produtos";

export function Footer() {
  const categorias = getCategoriasComSlug();

  return (
    <footer className="border-t border-black/5 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 pb-24 text-xs text-muted sm:px-6 md:pb-6">
        <p className="font-semibold text-ink">
          Vitrine de Ofertas — catálogo de produtos.
        </p>

        <nav aria-label="Categorias do catálogo">
          <ul className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <li className="font-semibold text-ink">Categorias:</li>
            {categorias.map((categoria) => (
              <li key={categoria.slug}>
                <Link
                  href={`/categoria/${categoria.slug}/`}
                  className="font-medium transition hover:text-shopee hover:underline"
                >
                  {categoria.nome}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/#catalogo"
                className="font-medium transition hover:text-shopee hover:underline"
              >
                Todas as ofertas
              </Link>
            </li>
          </ul>
        </nav>

        <p>
          Os botões &ldquo;Ver oferta&rdquo; abrem a loja de destino em uma nova
          aba. Preços e disponibilidade são de responsabilidade da loja.
        </p>
        <p>© 2026 Vitrine de Ofertas.</p>
      </div>
    </footer>
  );
}
