"use client";

import { useMemo, useRef, useState } from "react";
import type { OrdemCatalogo, Produto } from "@/types/produto";
import { normalizarTexto, ordenarProdutos } from "@/lib/produtos";
import { EmptyState } from "./EmptyState";
import { ProductGrid } from "./ProductGrid";

export function Catalogo({ produtos }: { produtos: Produto[] }) {
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState("Todas");
  const [ordem, setOrdem] = useState<OrdemCatalogo>("relevancia");
  const inputRef = useRef<HTMLInputElement>(null);

  const categorias = useMemo(
    () => [
      "Todas",
      ...Array.from(new Set(produtos.map((p) => p.categoria))).sort((a, b) =>
        a.localeCompare(b, "pt-BR"),
      ),
    ],
    [produtos],
  );

  const filtrados = useMemo(() => {
    const termo = normalizarTexto(busca);

    const lista = produtos.filter((produto) => {
      if (categoria !== "Todas" && produto.categoria !== categoria) {
        return false;
      }
      if (!termo) return true;

      const alvo = normalizarTexto(
        [
          produto.nome,
          produto.descricao,
          produto.categoria,
          produto.loja,
          ...produto.tags,
        ].join(" "),
      );
      return alvo.includes(termo);
    });

    return ordenarProdutos(lista, ordem);
  }, [produtos, busca, categoria, ordem]);

  const temFiltro = busca !== "" || categoria !== "Todas" || ordem !== "relevancia";

  function limparFiltros() {
    setBusca("");
    setCategoria("Todas");
    setOrdem("relevancia");
    inputRef.current?.focus();
  }

  return (
    <section
      id="catalogo"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 sm:px-6"
    >
      <div id="busca" className="scroll-mt-24">
        <label htmlFor="busca-produtos" className="sr-only">
          Buscar produtos
        </label>
        <div className="relative">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-muted"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            ref={inputRef}
            id="busca-produtos"
            type="search"
            value={busca}
            onChange={(event) => setBusca(event.target.value)}
            placeholder="Busque por produto, loja ou categoria..."
            className="w-full rounded-2xl border border-black/5 bg-white py-3 pl-11 pr-4 text-sm shadow-sm outline-none transition placeholder:text-muted/80 focus:ring-4 focus:ring-shopee/20"
          />
        </div>
      </div>

      <div id="categorias" className="mt-4 scroll-mt-24">
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {categorias.map((item) => {
            const ativo = categoria === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setCategoria(item)}
                aria-pressed={ativo}
                className={[
                  "shrink-0 rounded-full border px-3.5 py-2 text-xs font-bold transition sm:text-sm",
                  ativo
                    ? "border-shopee bg-shopee text-white shadow-sm"
                    : "border-black/10 bg-white text-muted hover:border-shopee/40 hover:text-shopee",
                ].join(" ")}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold sm:text-xl">
            Catálogo de ofertas
          </h2>
          <p className="text-xs text-muted">
            {filtrados.length} de {produtos.length} produtos
            {temFiltro && (
              <button
                type="button"
                onClick={limparFiltros}
                className="ml-2 font-bold text-shopee hover:underline"
              >
                limpar filtros
              </button>
            )}
          </p>
        </div>

        <label className="flex items-center gap-2 text-xs font-semibold text-muted">
          Ordenar
          <select
            value={ordem}
            onChange={(event) =>
              setOrdem(event.target.value as OrdemCatalogo)
            }
            className="rounded-xl border border-black/10 bg-white px-3 py-2 text-xs font-semibold text-ink outline-none transition focus:ring-4 focus:ring-shopee/20"
          >
            <option value="relevancia">Relevância</option>
            <option value="menor-preco">Menor preço</option>
            <option value="maior-desconto">Maior desconto</option>
            <option value="novidades">Novidades</option>
          </select>
        </label>
      </div>

      {filtrados.length > 0 ? (
        <ProductGrid produtos={filtrados} />
      ) : (
        <EmptyState onLimpar={limparFiltros} />
      )}
    </section>
  );
}
