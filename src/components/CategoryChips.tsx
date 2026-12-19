import Link from "next/link";
import type { CategoriaInfo } from "@/lib/produtos";

interface CategoryChipsProps {
  categorias: CategoriaInfo[];
  /** Categoria ativa (páginas /categoria/<slug>/). Sem valor = "Todas" */
  ativa?: string;
}

function classeChip(ativo: boolean): string {
  return [
    "shrink-0 rounded-full border px-3.5 py-2 text-xs font-bold transition sm:text-sm",
    ativo
      ? "border-shopee bg-shopee text-white shadow-sm"
      : "border-black/10 bg-white text-muted hover:border-shopee/40 hover:text-shopee",
  ].join(" ");
}

/** Chips de categoria como links estáticos (bom para SEO e links internos) */
export function CategoryChips({ categorias, ativa }: CategoryChipsProps) {
  return (
    <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
      <Link
        href="/#catalogo"
        aria-current={ativa ? undefined : "page"}
        className={classeChip(!ativa)}
      >
        Todas
      </Link>

      {categorias.map((categoria) => {
        const ativo = categoria.nome === ativa;

        return (
          <Link
            key={categoria.slug}
            href={`/categoria/${categoria.slug}/`}
            aria-current={ativo ? "page" : undefined}
            className={classeChip(ativo)}
          >
            {categoria.nome}
          </Link>
        );
      })}
    </div>
  );
}
