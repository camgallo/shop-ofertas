import type { Produto } from "@/types/produto";
import { ProductCard } from "./ProductCard";

export function ProductGrid({ produtos }: { produtos: Produto[] }) {
  return (
    <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {produtos.map((produto) => (
        <ProductCard key={produto.id} produto={produto} />
      ))}
    </div>
  );
}
