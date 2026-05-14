"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { removeWishlist } from "@/app/actions/wishlist";

export function WishlistRemove({ productId }: { productId: string }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      disabled={pending}
      className="mt-auto text-left text-sm font-semibold text-rose-300 hover:text-rose-200"
      onClick={() =>
        start(async () => {
          await removeWishlist(productId);
          router.refresh();
        })
      }
    >
      Remove
    </button>
  );
}
