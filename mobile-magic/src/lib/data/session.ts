import { cookies } from "next/headers";
import { createServiceClient } from "@/lib/supabase/service";

export async function getCartItemCount(): Promise<number> {
  try {
    const jar = await cookies();
    const sid = jar.get("mm_session")?.value;
    if (!sid) return 0;
    if (!process.env.SUPABASE_SERVICE_ROLE_KEY) return 0;
    const supabase = createServiceClient();
    const { data } = await supabase.from("cart_items").select("quantity").eq("session_id", sid);
    return data?.reduce((a, b) => a + b.quantity, 0) ?? 0;
  } catch {
    return 0;
  }
}
