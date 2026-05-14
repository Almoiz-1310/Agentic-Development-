"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { addToCart } from "@/app/actions/cart";
import { toggleWishlist } from "@/app/actions/wishlist";
import { recordProductView } from "@/app/actions/recent";
import { useToastStore } from "@/store/toast";

export function ProductActions({
  productId,
  initialWishlist,
}: {
  productId: string;
  initialWishlist: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const pushToast = useToastStore((s) => s.push);
  const [inWishlist, setInWishlist] = useState(initialWishlist);
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    void recordProductView(productId);
  }, [productId]);

  const busyLabel = useMemo(() => (pending ? "Working…" : null), [pending]);

  const authRedirect = () => {
    const next = pathname || "/";
    router.push(`/login?next=${encodeURIComponent(next)}`);
  };

  return (
    <div className="flex flex-wrap gap-3">
      <button
        type="button"
        disabled={pending}
        onClick={() =>
          startTransition(async () => {
            const res = await addToCart(productId, 1);
            if ("error" in res && res.error) {
              if (res.code === "AUTH_REQUIRED") {
                pushToast(res.error, "error");
                authRedirect();
              } else {
                pushToast(res.error, "error");
              }
            } else if ("ok" in res && res.ok) {
              pushToast("Added to cart");
              router.refresh();
            }
          })
        }
        className="inline-flex flex-1 min-w-[160px] items-center justify-center rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:opacity-60"
      >
        {busyLabel ?? "Add to cart"}
      </button>
      <button
        type="button"
        disabled={pending}
        onClick={() =>
          startTransition(async () => {
            const res = await toggleWishlist(productId);
            if ("error" in res && res.error) {
              if (res.code === "AUTH_REQUIRED") {
                pushToast(res.error, "error");
                authRedirect();
              } else {
                pushToast(res.error, "error");
              }
            } else if ("ok" in res && res.ok) {
              setInWishlist(Boolean(res.inWishlist));
              pushToast(res.inWishlist ? "Saved to wishlist" : "Removed from wishlist");
              router.refresh();
            }
          })
        }
        className="inline-flex flex-1 min-w-[160px] items-center justify-center rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-400/50 disabled:opacity-60"
      >
        {inWishlist ? "Remove from wishlist" : "Add to wishlist"}
      </button>
    </div>
  );
}
