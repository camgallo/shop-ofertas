export function EmptyState({ onLimpar }: { onLimpar: () => void }) {
  return (
    <div className="mt-6 flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-black/10 bg-white px-6 py-12 text-center">
      <span className="grid size-12 place-items-center rounded-full bg-shopee-soft text-shopee">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-6"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      </span>
      <div>
        <p className="font-bold">Nenhuma oferta encontrada</p>
        <p className="mt-1 text-sm text-muted">
          Tente outro termo ou remova os filtros de categoria.
        </p>
      </div>
      <button
        type="button"
        onClick={onLimpar}
        className="rounded-xl bg-shopee px-4 py-2 text-sm font-bold text-white transition hover:bg-shopee-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-shopee-dark"
      >
        Limpar filtros
      </button>
    </div>
  );
}
