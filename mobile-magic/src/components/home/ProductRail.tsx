import Link from "next/link";
import { ProductCard } from "@/components/catalog/ProductCard";
import type { Product } from "@/lib/types";

export function ProductRail({
  title,
  eyebrow,
  products,
  href,
}: {
  title: string;
  eyebrow: string;
  products: Product[];
  href: string;
}) {
  return (
    <section className="space-y-5">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300/80">{eyebrow}</p>
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">{title}</h2>
        </div>
        <Link href={href} className="text-sm font-medium text-cyan-300 hover:text-cyan-200">
          View more →
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
