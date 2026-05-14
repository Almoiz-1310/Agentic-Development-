"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { createServiceClient } from "@/lib/supabase/service";

async function getSessionId(): Promise<string | null> {
  const jar = await cookies();
  return jar.get("mm_session")?.value ?? null;
}

export async function addToCart(productId: string, quantity = 1) {
  const sessionId = await getSessionId();
  if (!sessionId) return { error: "No session" };
  const supabase = createServiceClient();

  const { data: existing } = await supabase
    .from("cart_items")
    .select("id, quantity")
    .eq("session_id", sessionId)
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
      session_id: sessionId,
      product_id: productId,
      quantity,
    });
    if (error) return { error: error.message };
  }
  revalidatePath("/cart");
  revalidatePath("/");
  return { ok: true };
}

export async function setCartQuantity(productId: string, quantity: number) {
  const sessionId = await getSessionId();
  if (!sessionId) return { error: "No session" };
  const supabase = createServiceClient();
  if (quantity <= 0) {
    await supabase.from("cart_items").delete().eq("session_id", sessionId).eq("product_id", productId);
  } else {
    const { error } = await supabase
      .from("cart_items")
      .update({ quantity })
      .eq("session_id", sessionId)
      .eq("product_id", productId);
    if (error) return { error: error.message };
  }
  revalidatePath("/cart");
  return { ok: true };
}

export async function removeFromCart(productId: string) {
  const sessionId = await getSessionId();
  if (!sessionId) return { error: "No session" };
  const supabase = createServiceClient();
  const { error } = await supabase
    .from("cart_items")
    .delete()
    .eq("session_id", sessionId)
    .eq("product_id", productId);
  if (error) return { error: error.message };
  revalidatePath("/cart");
  return { ok: true };
}
