"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export type AdminLoginState = { error: string | null };

export async function adminLogin(_prev: AdminLoginState | null, formData: FormData): Promise<AdminLoginState> {
  const password = String(formData.get("password") ?? "");
  const next = String(formData.get("next") ?? "/admin");
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) {
    return { error: "ADMIN_PASSWORD is not configured on the server." };
  }
  if (password !== expected) {
    return { error: "Invalid password." };
  }
  const jar = await cookies();
  jar.set("mm_admin", "1", {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 12,
  });
  redirect(next.startsWith("/") ? next : "/admin");
}

export async function adminLogout() {
  const jar = await cookies();
  jar.delete("mm_admin");
  redirect("/admin/login");
}
