import { Suspense } from "react";
import { ProductGrid } from "@/components/catalog/ProductGrid";
import { getCategories, getProducts } from "@/lib/data/catalog";
import type { Category } from "@/lib/types";

type Props = {
  searchParams: Promise<{ q?: string; category?: string; sort?: string }>;
};

export default async function ProductsPage({ searchParams }: Props) {
  const sp = await searchParams;
  const q = sp.q?.trim();
  const category = sp.category?.trim();
  const sortRaw = sp.sort;
  const sort =
    sortRaw === "price_asc" || sortRaw === "price_desc" || sortRaw === "rating" || sortRaw === "new"
      ? sortRaw
      : "new";

  const categories = await getCategories();

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <header className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300/80">Catalog</p>
        <h1 className="text-3xl font-semibold text-white sm:text-4xl">All electronics</h1>
        <p className="max-w-2xl text-sm text-slate-400">
          Search, filter by category, and sort by price or rating. Data is served from Supabase.
        </p>
      </header>

      <FiltersBar
        categories={categories}
        initial={{ q: q ?? "", category: category ?? "", sort }}
      />

      <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-white/[0.06]" />}>
        <ProductResults q={q} category={category} sort={sort} />
      </Suspense>
    </div>
  );
}

function FiltersBar({
  categories,
  initial,
}: {
  categories: Category[];
  initial: { q: string; category: string; sort: string };
}) {
  return (
    <form
      className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:flex-row sm:items-end sm:justify-between"
      method="get"
    >
      <input type="hidden" name="q" defaultValue={initial.q} />
      <label className="text-sm text-slate-300">
        Category
        <select
          name="category"
          defaultValue={initial.category}
          className="mt-1 block w-56 rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-sm text-white"
        >
          <option value="">All</option>
          {categories.map((c) => (
            <option key={c.id} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </label>
      <label className="text-sm text-slate-300">
        Sort
        <select
          name="sort"
          defaultValue={initial.sort}
          className="mt-1 block w-48 rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-sm text-white"
        >
          <option value="new">Newest</option>
          <option value="price_asc">Price: low to high</option>
          <option value="price_desc">Price: high to low</option>
          <option value="rating">Top rated</option>
        </select>
      </label>
      <button
        type="submit"
        className="self-end rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-300"
      >
        Apply
      </button>
      <p className="self-center text-xs text-slate-500 sm:ml-auto">Header search adds ?q= here.</p>
    </form>
  );
}

async function ProductResults({
  q,
  category,
  sort,
}: {
  q?: string;
  category?: string;
  sort: "new" | "price_asc" | "price_desc" | "rating";
}) {
  const safeQ = q ? q.replace(/[%_]/g, "") : undefined;
  const products = await getProducts({
    q: safeQ,
    categorySlug: category || undefined,
    sort,
  });
  return <ProductGrid products={products} />;
}
