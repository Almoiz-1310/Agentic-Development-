import Link from "next/link";
import { AdminNav } from "@/components/admin/AdminNav";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-slate-950">
      <AdminNav />
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-10">
        <div>
          <h1 className="text-3xl font-semibold text-white">Admin dashboard</h1>
          <p className="mt-2 text-sm text-slate-400">
            Manage categories, products, pricing, and offers. Upload images to the{" "}
            <code className="text-cyan-300">product-images</code> bucket via Supabase or paste image URLs.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            href="/admin/products"
            className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-cyan-400/40"
          >
            <h2 className="text-lg font-semibold text-white">Products</h2>
            <p className="mt-2 text-sm text-slate-400">Create, update, delete, and set flags (featured / trending).</p>
          </Link>
          <Link
            href="/admin/categories"
            className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-cyan-400/40"
          >
            <h2 className="text-lg font-semibold text-white">Categories</h2>
            <p className="mt-2 text-sm text-slate-400">Maintain department tiles shown on the homepage.</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
