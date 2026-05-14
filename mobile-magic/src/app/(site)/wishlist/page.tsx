import Link from "next/link";
import Image from "next/image";
import { getWishlistProducts } from "@/lib/data/catalog";
import { formatINRFromCents } from "@/lib/utils/money";
import { WishlistRemove } from "./ui";
import { getCurrentUser } from "@/lib/auth/user";

export default async function WishlistPage() {
  const user = await getCurrentUser();
  if (!user) {
    return null;
  }
  const products = await getWishlistProducts({ userId: user.id });

  if (!products.length) {
    return (
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-16 text-center sm:px-6">
        <h1 className="text-3xl font-semibold text-white">Wishlist is empty</h1>
        <p className="text-slate-400">Tap the heart on a product page to save it here.</p>
        <Link
          href="/products"
          className="inline-flex rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-300"
        >
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold text-white">Wishlist</h1>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => {
          const src = p.primary_image_url ?? "";
          const unsplash = src.includes("images.unsplash.com");
          return (
            <div key={p.id} className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
              <Link href={`/products/${p.slug}`} className="relative aspect-[4/3] bg-slate-900/60">
                <Image
                  src={src || "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80"}
                  alt={p.name}
                  fill
                  className="object-cover"
                  unoptimized={!unsplash}
                />
              </Link>
              <div className="flex flex-1 flex-col gap-2 p-4">
                <Link href={`/products/${p.slug}`} className="font-semibold text-white hover:text-cyan-200">
                  {p.name}
                </Link>
                <p className="text-lg font-bold text-white">{formatINRFromCents(p.price_cents)}</p>
                <WishlistRemove productId={p.id} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
