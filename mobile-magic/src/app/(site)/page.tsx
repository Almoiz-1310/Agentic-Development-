import Link from "next/link";
import { HeroSlider } from "@/components/home/HeroSlider";
import { CategoryShowcase } from "@/components/home/CategoryShowcase";
import { ProductRail } from "@/components/home/ProductRail";
import {
  getBestSellers,
  getCategories,
  getFeaturedProducts,
  getRecentlyViewed,
  getTrendingProducts,
} from "@/lib/data/catalog";
import { cookies } from "next/headers";
import { getCurrentUser } from "@/lib/auth/user";

export default async function HomePage() {
  const session = await cookies();
  const user = await getCurrentUser();
  const [categories, featured, trending, best] = await Promise.all([
    getCategories(),
    getFeaturedProducts(8),
    getTrendingProducts(8),
    getBestSellers(8),
  ]);
  const sid = session.get("mm_session")?.value;
  const recent = user?.id
    ? await getRecentlyViewed({ userId: user.id }, 8)
    : sid
      ? await getRecentlyViewed({ sessionId: sid }, 8)
      : [];

  const brands = ["Nexora", "Luma", "Vertex", "ClimateX", "WashPro", "CoolWorks", "AudioLab", "WearIQ"];

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-10 sm:px-6 lg:space-y-20 lg:px-8">
      <HeroSlider />

      <section className="rounded-3xl border border-white/10 bg-gradient-to-r from-cyan-500/10 via-blue-600/10 to-purple-500/10 p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200/80">Offers</p>
            <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">Exchange bonus + no-cost EMI</h2>
            <p className="mt-2 max-w-xl text-sm text-slate-300">
              Pick up a new flagship or upgrade your living room — curated bundles with realistic pricing and
              premium-feel presentation.
            </p>
          </div>
          <Link
            href="/products?sort=price_desc"
            className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
          >
            Shop top picks
          </Link>
        </div>
      </section>

      <CategoryShowcase categories={categories} />

      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300/80">Brands</p>
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">Trusted partners</h2>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          {brands.map((b) => (
            <span
              key={b}
              className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-200"
            >
              {b}
            </span>
          ))}
        </div>
      </section>

      <ProductRail title="Featured picks" eyebrow="Curated" products={featured} href="/products?sort=rating" />
      <ProductRail title="Trending now" eyebrow="Hot" products={trending} href="/products?category=smartphones" />
      <ProductRail title="Best sellers" eyebrow="Top rated" products={best} href="/products?sort=rating" />

      {recent.length ? (
        <ProductRail title="Recently viewed" eyebrow="For you" products={recent} href="/products" />
      ) : null}
    </div>
  );
}
