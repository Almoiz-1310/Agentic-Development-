import { cookies } from "next/headers";
import { createServiceClient } from "@/lib/supabase/service";
import { getCurrentUser } from "@/lib/auth/user";

export async function getCartItemCount(): Promise<number> {
  try {
    if (!process.env.SUPABASE_SERVICE_ROLE_KEY) return 0;
    const user = await getCurrentUser();
    const supabase = createServiceClient();
    if (user) {
      const { data } = await supabase.from("cart_items").select("quantity").eq("user_id", user.id);
      return data?.reduce((a, b) => a + b.quantity, 0) ?? 0;
    }
    const jar = await cookies();
    const sid = jar.get("mm_session")?.value;
    if (!sid) return 0;
    const { data } = await supabase
      .from("cart_items")
      .select("quantity")
      .eq("session_id", sid)
      .is("user_id", null);
    return data?.reduce((a, b) => a + b.quantity, 0) ?? 0;
  } catch {
    return 0;
  }
}
