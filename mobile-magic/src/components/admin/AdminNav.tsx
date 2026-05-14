import Link from "next/link";
import { adminLogout } from "@/app/actions/admin";

export function AdminNav() {
  return (
    <div className="border-b border-white/10 bg-slate-900/80">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-4 py-4 sm:justify-between">
        <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
          <Link href="/" className="text-slate-400 hover:text-white">
            ← Storefront
          </Link>
          <Link href="/admin" className="text-white">
            Dashboard
          </Link>
          <Link href="/admin/products" className="text-slate-300 hover:text-white">
            Products
          </Link>
          <Link href="/admin/categories" className="text-slate-300 hover:text-white">
            Categories
          </Link>
        </div>
        <form action={adminLogout}>
          <button type="submit" className="text-sm font-semibold text-rose-300 hover:text-rose-200">
            Sign out
          </button>
        </form>
      </div>
    </div>
  );
}
