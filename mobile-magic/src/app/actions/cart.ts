"use server";

import { revalidatePath } from "next/cache";
import { createServiceClient } from "@/lib/supabase/service";
import { getCurrentUser } from "@/lib/auth/user";

export type CartActionResult =
  | { ok: true }
  | { error: string; code?: "AUTH_REQUIRED" };

export async function addToCart(productId: string, quantity = 1): Promise<CartActionResult> {
  const user = await getCurrentUser();
  if (!user) return { error: "Sign in to add items to your cart.", code: "AUTH_REQUIRED" };

  const supabase = createServiceClient();
  const { data: existing } = await supabase
    .from("cart_items")
    .select("id, quantity")
    .eq("user_id", user.id)
    .eq("product_id", productId)
    .maybeSingle();

  if (existing) {
    const { error } = await supabase
      .from("cart_items")
      .update({ quantity: existing.quantity + quantity })
      .eq("id", existing.id);
    if (error) return { error: error.message };
  } else {
    const { error } = await supabase.from("cart_items").insert({
      user_id: user.id,
      product_id: productId,
      quantity,
    });
    if (error) return { error: error.message };
  }
  revalidatePath("/cart");
  revalidatePath("/");
  return { ok: true };
}

export async function setCartQuantity(productId: string, quantity: number): Promise<CartActionResult> {
  const user = await getCurrentUser();
  if (!user) return { error: "Sign in to manage your cart.", code: "AUTH_REQUIRED" };

  const supabase = createServiceClient();
  if (quantity <= 0) {
    await supabase.from("cart_items").delete().eq("user_id", user.id).eq("product_id", productId);
  } else {
    const { error } = await supabase
      .from("cart_items")
      .update({ quantity })
      .eq("user_id", user.id)
      .eq("product_id", productId);
    if (error) return { error: error.message };
  }
  revalidatePath("/cart");
  return { ok: true };
}

export async function removeFromCart(productId: string): Promise<CartActionResult> {
  const user = await getCurrentUser();
  if (!user) return { error: "Sign in to manage your cart.", code: "AUTH_REQUIRED" };

  const supabase = createServiceClient();
  const { error } = await supabase.from("cart_items").delete().eq("user_id", user.id).eq("product_id", productId);
  if (error) return { error: error.message };
  revalidatePath("/cart");
  return { ok: true };
}
