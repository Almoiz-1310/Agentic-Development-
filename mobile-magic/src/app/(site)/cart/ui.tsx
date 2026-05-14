"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { removeFromCart, setCartQuantity } from "@/app/actions/cart";

export function CartControls({ productId, quantity }: { productId: string; quantity: number }) {
  const router = useRouter();
  const [pending, start] = useTransition();

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        disabled={pending || quantity <= 1}
        className="h-8 w-8 rounded-lg border border-white/10 text-lg leading-none text-white hover:bg-white/5 disabled:opacity-40"
        onClick={() =>
          start(async () => {
            await setCartQuantity(productId, quantity - 1);
            router.refresh();
          })
        }
      >
        −
      </button>
      <span className="min-w-[2ch] text-center text-sm text-white">{quantity}</span>
      <button
        type="button"
        disabled={pending}
        className="h-8 w-8 rounded-lg border border-white/10 text-lg leading-none text-white hover:bg-white/5"
        onClick={() =>
          start(async () => {
            await setCartQuantity(productId, quantity + 1);
            router.refresh();
          })
        }
      >
        +
      </button>
      <button
        type="button"
        disabled={pending}
        className="ml-2 text-xs font-semibold text-rose-300 hover:text-rose-200"
        onClick={() =>
          start(async () => {
            await removeFromCart(productId);
            router.refresh();
          })
        }
      >
        Remove
      </button>
    </div>
  );
}
