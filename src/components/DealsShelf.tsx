"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { getOfertasDoDia } from "@/lib/produtos";
import { ProductCard } from "./ProductCard";

/** Prateleira horizontal com os maiores descontos (scroll lateral + setas) */
export function DealsShelf() {
  const ofertas = getOfertasDoDia(6);
  const trilhaRef = useRef<HTMLDivElement>(null);
  const [podeVoltar, setPodeVoltar] = useState(false);
  const [podeAvancar, setPodeAvancar] = useState(false);

  const atualizarSetas = useCallback(() => {
    const el = trilhaRef.current;
    if (!el) return;

    const folga = 4;
    setPodeVoltar(el.scrollLeft > folga);
    setPodeAvancar(
      el.scrollLeft + el.clientWidth < el.scrollWidth - folga,
    );
  }, []);

  useEffect(() => {
    atualizarSetas();

    const el = trilhaRef.current;
    if (!el) return;

    const observer = new ResizeObserver(atualizarSetas);
    observer.observe(el);
    window.addEventListener("resize", atualizarSetas);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", atualizarSetas);
    };
  }, [atualizarSetas]);

  function rolar(direcao: -1 | 1) {
    const el = trilhaRef.current;
    if (!el) return;

    const card = el.querySelector<HTMLElement>("[data-card]");
    const passo = card
      ? card.offsetWidth + 12
      : Math.round(el.clientWidth * 0.8);

    el.scrollBy({ left: direcao * passo * 2, behavior: "smooth" });
  }

  return (
    <div className="relative">
      <div
        ref={trilhaRef}
        onScroll={atualizarSetas}
        aria-label="Prateleira de ofertas do dia"
        className="no-scrollbar flex snap-x snap-mandatory items-stretch gap-3 overflow-x-auto scroll-smooth pb-2"
      >
        {ofertas.map((produto) => (
          <div
            key={produto.id}
            data-card
            className="w-[168px] shrink-0 snap-start sm:w-[200px]"
          >
            <ProductCard produto={produto} compacto />
          </div>
        ))}
      </div>

      {podeVoltar && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 rounded-l-2xl bg-gradient-to-r from-white via-white/80 to-transparent"
        />
      )}
      {podeAvancar && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-12 rounded-r-2xl bg-gradient-to-l from-white via-white/80 to-transparent"
        />
      )}

      <button
        type="button"
        onClick={() => rolar(-1)}
        disabled={!podeVoltar}
        aria-label="Ver ofertas anteriores"
        className="absolute left-0 top-1/2 hidden size-9 -translate-y-1/2 place-items-center rounded-full border border-black/10 bg-white/95 text-ink shadow-md transition hover:bg-shopee hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-shopee disabled:pointer-events-none disabled:opacity-0 md:grid"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4"
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>

      <button
        type="button"
        onClick={() => rolar(1)}
        disabled={!podeAvancar}
        aria-label="Ver próximas ofertas"
        className="absolute right-0 top-1/2 hidden size-9 -translate-y-1/2 place-items-center rounded-full border border-black/10 bg-white/95 text-ink shadow-md transition hover:bg-shopee hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-shopee disabled:pointer-events-none disabled:opacity-0 md:grid"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4"
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>
    </div>
  );
}
