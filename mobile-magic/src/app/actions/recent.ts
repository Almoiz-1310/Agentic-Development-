"use server";

import { cookies } from "next/headers";
import { createServiceClient } from "@/lib/supabase/service";

async function getSessionId(): Promise<string | null> {
  const jar = await cookies();
  return jar.get("mm_session")?.value ?? null;
}

export async function recordProductView(productId: string) {
  const sessionId = await getSessionId();
  if (!sessionId) return;
  const supabase = createServiceClient();
  await supabase.from("recently_viewed").delete().eq("session_id", sessionId).eq("product_id", productId);
  await supabase.from("recently_viewed").insert({ session_id: sessionId, product_id: productId });

  const { data: overflow } = await supabase
    .from("recently_viewed")
    .select("id")
    .eq("session_id", sessionId)
    .order("viewed_at", { ascending: false })
    .range(30, 999);

  if (overflow?.length) {
    await supabase.from("recently_viewed").delete().in(
      "id",
      overflow.map((r) => r.id)
    );
  }
}
