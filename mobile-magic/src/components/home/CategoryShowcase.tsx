import Link from "next/link";
import Image from "next/image";
import type { Category } from "@/lib/types";

export function CategoryShowcase({ categories }: { categories: Category[] }) {
  return (
    <section className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300/80">Categories</p>
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">Shop by department</h2>
        </div>
        <Link href="/products" className="text-sm font-medium text-cyan-300 hover:text-cyan-200">
          See all →
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        {categories.slice(0, 12).map((c) => (
          <Link
            key={c.id}
            href={`/products?category=${encodeURIComponent(c.slug)}`}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-3 shadow-[0_18px_50px_-40px_rgba(0,0,0,0.9)] transition hover:border-cyan-400/40"
          >
            <div className="relative mb-3 aspect-[4/3] overflow-hidden rounded-xl bg-slate-900/60">
              {c.image_url ? (
                <Image
                  src={c.image_url}
                  alt={c.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="200px"
                />
              ) : null}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
            </div>
            <p className="text-sm font-semibold text-white">{c.name}</p>
            <p className="mt-1 line-clamp-2 text-xs text-slate-400">{c.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
