const itens = [
  {
    href: "#inicio",
    label: "Início",
    icon: (
      <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1v-9.5Z" />
    ),
  },
  {
    href: "#ofertas",
    label: "Ofertas",
    icon: (
      <>
        <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V4h9l8.6 8.6a1.4 1.4 0 0 1 0 2.8Z" />
        <circle cx="7.5" cy="8.5" r="1.2" />
      </>
    ),
  },
  {
    href: "#categorias",
    label: "Categorias",
    icon: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </>
    ),
  },
  {
    href: "#busca",
    label: "Buscar",
    icon: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </>
    ),
  },
];

/** Barra de navegação inferior, visível apenas no mobile (traço do template nº 2) */
export function MobileNav() {
  return (
    <nav
      aria-label="Navegação rápida"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-black/5 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-4">
        {itens.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              className="flex flex-col items-center gap-1 py-2 text-[11px] font-semibold text-muted transition active:text-shopee"
            >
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
                {item.icon}
              </svg>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
