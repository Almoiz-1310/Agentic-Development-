import Link from "next/link";
import { AdminNav } from "@/components/admin/AdminNav";
import { deleteProductForm } from "@/app/actions/products-admin";
import { createClient } from "@/lib/supabase/server";
import { formatINRFromCents } from "@/lib/utils/money";

export default async function AdminProductsPage() {
  const supabase = await createClient();
  const { data: products } = await supabase
    .from("products")
    .select("id,name,slug,price_cents,stock,is_featured,is_trending,is_best_seller")
    .order("created_at", { ascending: false });

  return (
    <div className="min-h-screen bg-slate-950">
      <AdminNav />
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold text-white">Products</h1>
            <p className="mt-1 text-sm text-slate-400">Full catalog list with quick edit links.</p>
          </div>
          <Link
            href="/admin/products/new"
            className="rounded-full bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-300"
          >
            New product
          </Link>
        </div>
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="min-w-full divide-y divide-white/10 text-sm">
            <thead className="bg-white/[0.04] text-left text-xs uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3">Flags</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {(products ?? []).map((p) => (
                <tr key={p.id} className="text-slate-200">
                  <td className="px-4 py-3 font-medium text-white">{p.name}</td>
                  <td className="px-4 py-3">{formatINRFromCents(p.price_cents)}</td>
                  <td className="px-4 py-3">{p.stock}</td>
                  <td className="px-4 py-3 text-xs text-slate-400">
                    {[p.is_featured && "featured", p.is_trending && "trending", p.is_best_seller && "bestseller"]
                      .filter(Boolean)
                      .join(", ") || "—"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-3">
                      <Link href={`/admin/products/${p.id}/edit`} className="font-semibold text-cyan-300 hover:text-cyan-200">
                        Edit
                      </Link>
                      <form action={deleteProductForm} className="inline">
                        <input type="hidden" name="id" value={p.id} />
                        <button type="submit" className="text-xs font-semibold text-rose-300 hover:text-rose-200">
                          Delete
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
