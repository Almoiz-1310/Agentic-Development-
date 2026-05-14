"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { createServiceClient } from "@/lib/supabase/service";

async function getSessionId(): Promise<string | null> {
  const jar = await cookies();
  return jar.get("mm_session")?.value ?? null;
}

export async function toggleWishlist(productId: string) {
  const sessionId = await getSessionId();
  if (!sessionId) return { error: "No session" };
  const supabase = createServiceClient();

  const { data: row } = await supabase
    .from("wishlist_items")
    .select("id")
    .eq("session_id", sessionId)
    .eq("product_id", productId)
    .maybeSingle();

  if (row) {
    await supabase.from("wishlist_items").delete().eq("id", row.id);
    revalidatePath("/wishlist");
    return { ok: true, inWishlist: false };
  }

  const { error } = await supabase.from("wishlist_items").insert({
    session_id: sessionId,
    product_id: productId,
  });
  if (error) return { error: error.message };
  revalidatePath("/wishlist");
  return { ok: true, inWishlist: true };
}

export async function removeWishlist(productId: string) {
  const sessionId = await getSessionId();
  if (!sessionId) return { error: "No session" };
  const supabase = createServiceClient();
  await supabase.from("wishlist_items").delete().eq("session_id", sessionId).eq("product_id", productId);
  revalidatePath("/wishlist");
  return { ok: true };
}
