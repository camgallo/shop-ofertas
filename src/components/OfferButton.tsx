interface OfferButtonProps {
  href: string;
  /** Nome do produto, usado no aria-label por acessibilidade */
  produto?: string;
  compacto?: boolean;
  className?: string;
}

/**
 * Substitui "Adicionar ao carrinho / Finalizar compra".
 * Abre a URL da oferta em nova aba, sempre com rel="noopener noreferrer".
 */
export function OfferButton({
  href,
  produto,
  compacto = false,
  className = "",
}: OfferButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        produto ? `Ver oferta de ${produto} na loja` : "Ver oferta na loja"
      }
      className={[
        "inline-flex items-center justify-center gap-1.5 rounded-xl bg-shopee font-bold text-white",
        "transition hover:bg-shopee-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-shopee-dark",
        compacto ? "px-2.5 py-2 text-xs" : "px-3 py-2.5 text-sm",
        className,
      ].join(" ")}
    >
      Ver oferta
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={compacto ? "size-3.5" : "size-4"}
      >
        <path d="M7 13 13 7" />
        <path d="M8 7h5v5" />
      </svg>
    </a>
  );
}
