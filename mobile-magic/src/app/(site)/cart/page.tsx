import Link from "next/link";
import Image from "next/image";
import { getCartWithProducts } from "@/lib/data/catalog";
import { formatINRFromCents } from "@/lib/utils/money";
import { CartControls } from "./ui";
import { getCurrentUser } from "@/lib/auth/user";

export default async function CartPage() {
  const user = await getCurrentUser();
  if (!user) {
    return null;
  }
  const lines = await getCartWithProducts({ userId: user.id });
  const subtotal = lines.reduce((sum, l) => sum + l.product.price_cents * l.quantity, 0);

  if (!lines.length) {
    return (
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-16 text-center sm:px-6">
        <h1 className="text-3xl font-semibold text-white">Your cart is empty</h1>
        <p className="text-slate-400">Browse the catalog and tap “Add to cart” on any product.</p>
        <Link
          href="/products"
          className="inline-flex rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-300"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold text-white">Cart</h1>
      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          {lines.map(({ product, quantity }) => {
            const src = product.primary_image_url ?? "";
            const unsplash = src.includes("images.unsplash.com");
            return (
              <div
                key={product.id}
                className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4"
              >
                <Link href={`/products/${product.slug}`} className="relative h-24 w-28 shrink-0 overflow-hidden rounded-xl bg-slate-900/60">
                  <Image
                    src={src || "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&q=80"}
                    alt={product.name}
                    fill
                    className="object-cover"
                    unoptimized={!unsplash}
                  />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <Link href={`/products/${product.slug}`} className="truncate font-semibold text-white hover:text-cyan-200">
                    {product.name}
                  </Link>
                  <p className="text-sm text-slate-400">{product.brand ?? product.categories?.name}</p>
                  <div className="mt-auto flex flex-wrap items-center gap-3">
                    <p className="text-lg font-bold text-white">{formatINRFromCents(product.price_cents)}</p>
                    <CartControls productId={product.id} quantity={quantity} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <aside className="h-fit space-y-4 rounded-2xl border border-white/10 bg-gradient-to-b from-cyan-500/10 to-transparent p-6">
          <h2 className="text-lg font-semibold text-white">Summary</h2>
          <div className="flex justify-between text-sm text-slate-300">
            <span>Subtotal</span>
            <span className="font-semibold text-white">{formatINRFromCents(subtotal)}</span>
          </div>
          <p className="text-xs text-slate-500">Taxes and delivery are illustrative for this demo storefront.</p>
          <button
            type="button"
            className="w-full rounded-full bg-cyan-400 py-3 text-sm font-semibold text-slate-950 opacity-80"
            disabled
          >
            Checkout (demo)
          </button>
        </aside>
      </div>
    </div>
  );
}
