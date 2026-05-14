"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/lib/types";
import { formatINRFromCents } from "@/lib/utils/money";
import { cn } from "@/lib/utils/cn";

function pickImageUrl(p: Product) {
  return (
    p.primary_image_url ??
    "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80"
  );
}

export function ProductCard({
  product,
  className,
}: {
  product: Product;
  className?: string;
}) {
  const src = pickImageUrl(product);
  const unsplash = src.includes("images.unsplash.com");

  return (
    <motion.div whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 320, damping: 22 }}>
      <Link
        href={`/products/${product.slug}`}
        className={cn(
          "group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-transparent shadow-[0_20px_60px_-40px_rgba(0,0,0,0.9)] backdrop-blur",
          className
        )}
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-slate-900/60">
          <Image
            src={src}
            alt={product.name}
            fill
            sizes="(max-width:768px) 100vw, (max-width:1200px) 33vw, 25vw"
            className="object-cover transition duration-500 group-hover:scale-[1.04]"
            unoptimized={!unsplash}
          />
          {product.offer_label ? (
            <span className="absolute left-3 top-3 rounded-full bg-cyan-500/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-950">
              {product.offer_label}
            </span>
          ) : null}
          {product.discount_percent > 0 ? (
            <span className="absolute right-3 top-3 rounded-full bg-rose-500/90 px-2 py-1 text-[11px] font-bold text-white">
              -{product.discount_percent}%
            </span>
          ) : null}
        </div>
        <div className="flex flex-1 flex-col gap-2 p-4">
          <p className="text-xs font-medium uppercase tracking-wider text-cyan-300/80">
            {product.categories?.name ?? "Electronics"}
          </p>
          <h3 className="line-clamp-2 text-base font-semibold leading-snug text-white">{product.name}</h3>
          <div className="mt-auto flex items-end justify-between gap-2">
            <div>
              <p className="text-lg font-bold text-white">{formatINRFromCents(product.price_cents)}</p>
              {product.compare_at_price_cents && product.compare_at_price_cents > product.price_cents ? (
                <p className="text-xs text-slate-400 line-through">
                  {formatINRFromCents(product.compare_at_price_cents)}
                </p>
              ) : null}
            </div>
            <div className="text-right text-xs text-amber-300/90">
              ★ {product.rating}{" "}
              <span className="text-slate-500">({product.review_count.toLocaleString("en-IN")})</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
