"use server";

import { signOut } from "@/app/actions/auth";

/** @deprecated Legacy password admin — use Supabase sign-in at /login?next=/admin */
export async function adminLogout() {
  await signOut();
}
