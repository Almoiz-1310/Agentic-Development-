import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductActions } from "@/components/catalog/ProductActions";
import { ProductCard } from "@/components/catalog/ProductCard";
import {
  getProductBySlug,
  getProductImages,
  getRelatedProducts,
  getWishlistIds,
} from "@/lib/data/catalog";
import { formatINRFromCents } from "@/lib/utils/money";
import { getCurrentUser } from "@/lib/auth/user";
import { cookies } from "next/headers";

type Props = { params: Promise<{ slug: string }> };

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const user = await getCurrentUser();
  const jar = await cookies();
  const sid = jar.get("mm_session")?.value;
  const [images, related, wishlist] = await Promise.all([
    getProductImages(product.id),
    getRelatedProducts(product.category_id, product.id, 6),
    user?.id
      ? getWishlistIds({ userId: user.id })
      : sid
        ? getWishlistIds({ sessionId: sid })
        : Promise.resolve(new Set<string>()),
  ]);

  const gallery = [
    ...(product.primary_image_url ? [{ url: product.primary_image_url, id: "primary" }] : []),
    ...images.map((i) => ({ url: i.url, id: i.id })),
  ].filter((v, idx, arr) => arr.findIndex((x) => x.url === v.url) === idx);

  const specs = product.specs && typeof product.specs === "object" ? product.specs : {};

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
      <div className="text-sm text-slate-400">
        <Link href="/products" className="hover:text-white">
          Shop
        </Link>
        <span className="px-2">/</span>
        {product.categories?.slug ? (
          <Link href={`/products?category=${encodeURIComponent(product.categories.slug)}`} className="hover:text-white">
            {product.categories.name}
          </Link>
        ) : (
          <span>Product</span>
        )}
        <span className="px-2">/</span>
        <span className="text-white">{product.name}</span>
      </div>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="relative aspect-square overflow-hidden rounded-3xl border border-white/10 bg-slate-900/50">
            <Image
              src={gallery[0]?.url ?? "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=1200&q=80"}
              alt={product.name}
              fill
              priority
              className="object-cover"
              sizes="(max-width:1024px) 100vw, 50vw"
              unoptimized={!(gallery[0]?.url ?? "").includes("images.unsplash.com")}
            />
            {product.offer_label ? (
              <span className="absolute left-4 top-4 rounded-full bg-cyan-500/90 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-950">
                {product.offer_label}
              </span>
            ) : null}
          </div>
          {gallery.length > 1 ? (
            <div className="grid grid-cols-4 gap-3">
              {gallery.slice(1, 5).map((g) => (
                <div key={g.id} className="relative aspect-square overflow-hidden rounded-2xl border border-white/10">
                  <Image
                    src={g.url}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="120px"
                    unoptimized={!g.url.includes("images.unsplash.com")}
                  />
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300/80">
              {product.brand ?? product.categories?.name ?? "Electronics"}
            </p>
            <h1 className="text-3xl font-semibold text-white sm:text-4xl">{product.name}</h1>
            <div className="flex flex-wrap items-center gap-3 text-sm text-amber-300/90">
              <span>
                ★ {product.rating}{" "}
                <span className="text-slate-500">({product.review_count.toLocaleString("en-IN")} reviews)</span>
              </span>
              <span className="text-slate-600">|</span>
              <span className="text-slate-300">{product.stock > 0 ? `In stock (${product.stock})` : "Low stock"}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <p className="text-4xl font-bold text-white">{formatINRFromCents(product.price_cents)}</p>
            {product.compare_at_price_cents && product.compare_at_price_cents > product.price_cents ? (
              <p className="text-lg text-slate-500 line-through">
                {formatINRFromCents(product.compare_at_price_cents)}
              </p>
            ) : null}
            {product.discount_percent > 0 ? (
              <span className="rounded-full bg-rose-500/90 px-2.5 py-1 text-xs font-bold text-white">
                Save {product.discount_percent}%
              </span>
            ) : null}
          </div>

          <ProductActions productId={product.id} initialWishlist={wishlist.has(product.id)} />

          <div className="prose prose-invert max-w-none">
            <h2 className="text-lg font-semibold text-white">Overview</h2>
            <p className="text-sm leading-relaxed text-slate-300">{product.description}</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <h2 className="text-lg font-semibold text-white">Specifications</h2>
            <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {Object.entries(specs).map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-white/5 py-2 text-sm">
                  <dt className="text-slate-400">{k}</dt>
                  <dd className="text-right font-medium text-white">{String(v)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {related.length ? (
        <section className="space-y-5">
          <h2 className="text-2xl font-semibold text-white">Related products</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
