import Link from "next/link";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { AdminNav } from "@/components/admin/AdminNav";
import { getCurrentUser } from "@/lib/auth/user";
import { isAllowedAdminEmail } from "@/lib/auth/admin-access";

export default async function AdminPanelLayout({ children }: { children: ReactNode }) {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login?next=/admin");
  }
  if (!isAllowedAdminEmail(user.email)) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-4 text-center">
        <h1 className="text-2xl font-semibold text-white">Admin access restricted</h1>
        <p className="mt-3 max-w-md text-sm text-slate-400">
          Signed in as <span className="text-slate-200">{user.email}</span>. Add this address to{" "}
          <code className="text-cyan-300">ADMIN_EMAILS</code> in your server environment to grant access. In
          development, any signed-in user is allowed when <code className="text-cyan-300">ADMIN_EMAILS</code> is unset.
        </p>
        <Link href="/account" className="mt-8 text-sm font-semibold text-cyan-300 hover:text-cyan-200">
          Back to account
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <AdminNav />
      {children}
    </div>
  );
}
