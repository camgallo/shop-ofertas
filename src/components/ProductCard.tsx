import Link from "next/link";
import type { Produto } from "@/types/produto";
import {
  calcularDesconto,
  formatarPreco,
  formatarVendidos,
} from "@/lib/produtos";
import { OfferButton } from "./OfferButton";

interface ProductCardProps {
  produto: Produto;
  compacto?: boolean;
}

export function ProductCard({ produto, compacto = false }: ProductCardProps) {
  const desconto = calcularDesconto(produto);
  const urlProduto = `/produto/${produto.slug}/`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-card transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(17,24,39,0.10)]">
      <Link
        href={urlProduto}
        className="relative block aspect-square overflow-hidden bg-shopee-soft"
        aria-label={`Ver detalhes de ${produto.nome}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={produto.imagem}
          alt={produto.nome}
          loading="lazy"
          width={800}
          height={800}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        {desconto > 0 && (
          <span className="absolute left-2 top-2 rounded-md bg-shopee px-1.5 py-0.5 text-[11px] font-extrabold text-white shadow-sm">
            -{desconto}%
          </span>
        )}
        <span className="absolute bottom-2 left-2 rounded-md bg-black/55 px-1.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
          {produto.loja}
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-1.5 p-2.5 sm:p-3">
        <Link
          href={urlProduto}
          className="line-clamp-2 min-h-10 text-[13px] font-medium leading-5 text-ink transition hover:text-shopee sm:text-sm"
        >
          {produto.nome}
        </Link>

        <div className="mt-auto">
          <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
            <span className="text-base font-extrabold text-shopee sm:text-lg">
              {formatarPreco(produto.preco)}
            </span>
            {produto.precoAntigo && (
              <span className="text-[11px] text-muted line-through">
                {formatarPreco(produto.precoAntigo)}
              </span>
            )}
          </div>
          <div className="mt-0.5 flex items-center gap-1 text-[11px] text-muted">
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="size-3 text-amber-500"
            >
              <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5Z" />
            </svg>
            <span>{produto.avaliacao.toFixed(1)}</span>
            <span aria-hidden="true">·</span>
            <span>{formatarVendidos(produto.vendidos)}</span>
          </div>
        </div>

        <OfferButton
          href={produto.urlOferta}
          produto={produto.nome}
          compacto={compacto}
          className="mt-1.5 w-full"
        />
      </div>
    </article>
  );
}
