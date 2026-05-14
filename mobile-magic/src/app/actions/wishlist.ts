"use server";

import { revalidatePath } from "next/cache";
import { createServiceClient } from "@/lib/supabase/service";
import { getCurrentUser } from "@/lib/auth/user";

export type WishlistResult =
  | { ok: true; inWishlist: boolean }
  | { error: string; code?: "AUTH_REQUIRED" };

export async function toggleWishlist(productId: string): Promise<WishlistResult> {
  const user = await getCurrentUser();
  if (!user) return { error: "Sign in to use your wishlist.", code: "AUTH_REQUIRED" };

  const supabase = createServiceClient();
  const { data: row } = await supabase
    .from("wishlist_items")
    .select("id")
    .eq("user_id", user.id)
    .eq("product_id", productId)
    .maybeSingle();

  if (row) {
    await supabase.from("wishlist_items").delete().eq("id", row.id);
    revalidatePath("/wishlist");
    return { ok: true, inWishlist: false };
  }

  const { error } = await supabase.from("wishlist_items").insert({
    user_id: user.id,
    product_id: productId,
  });
  if (error) return { error: error.message };
  revalidatePath("/wishlist");
  return { ok: true, inWishlist: true };
}

export async function removeWishlist(productId: string): Promise<WishlistResult> {
  const user = await getCurrentUser();
  if (!user) return { error: "Sign in to manage your wishlist.", code: "AUTH_REQUIRED" };

  const supabase = createServiceClient();
  await supabase.from("wishlist_items").delete().eq("user_id", user.id).eq("product_id", productId);
  revalidatePath("/wishlist");
  return { ok: true, inWishlist: false };
}
