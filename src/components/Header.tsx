import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-shopee text-white shadow-[0_2px_10px_rgba(0,0,0,0.14)]">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6">
        <Link
          href="/#inicio"
          className="flex items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          aria-label="Vitrine de Ofertas — página inicial"
        >
          <span className="grid size-9 place-items-center rounded-xl bg-white/15 ring-1 ring-white/25">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-5"
            >
              <path d="M6 8h12l-1 11a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L6 8Z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
              <path d="M9.5 13.5c.7.8 1.5 1.2 2.5 1.2s1.8-.4 2.5-1.2" />
            </svg>
          </span>
          <span className="leading-tight">
            <span className="block text-base font-extrabold tracking-tight">
              Vitrine de Ofertas
            </span>
            <span className="hidden text-[11px] text-white/80 sm:block">
              Achados com desconto, direto na loja
            </span>
          </span>
        </Link>

        <nav
          aria-label="Navegação principal"
          className="ml-auto hidden items-center gap-1 text-sm font-semibold md:flex"
        >
          <Link
            href="/#ofertas"
            className="rounded-full px-3 py-2 transition hover:bg-white/15"
          >
            Ofertas do dia
          </Link>
          <Link
            href="/#categorias"
            className="rounded-full px-3 py-2 transition hover:bg-white/15"
          >
            Categorias
          </Link>
          <Link
            href="/#catalogo"
            className="rounded-full px-3 py-2 transition hover:bg-white/15"
          >
            Catálogo
          </Link>
        </nav>
      </div>
    </header>
  );
}
