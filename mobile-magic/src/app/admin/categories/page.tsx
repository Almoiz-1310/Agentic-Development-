import Link from "next/link";
import { AdminNav } from "@/components/admin/AdminNav";
import { CategoryCreateForm } from "@/components/admin/CategoryCreateForm";
import { CategoryEditForm } from "@/components/admin/CategoryEditForm";
import { deleteCategoryForm } from "@/app/actions/categories";
import { createClient } from "@/lib/supabase/server";
import type { Category } from "@/lib/types";

export default async function AdminCategoriesPage() {
  const supabase = await createClient();
  const { data: categories } = await supabase.from("categories").select("*").order("display_order");

  return (
    <div className="min-h-screen bg-slate-950">
      <AdminNav />
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold text-white">Categories</h1>
            <p className="mt-1 text-sm text-slate-400">Shown on the homepage department grid.</p>
          </div>
          <Link href="/admin" className="text-sm text-cyan-300 hover:text-cyan-200">
            ← Dashboard
          </Link>
        </div>

        <CategoryCreateForm />

        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-white">Existing</h2>
          {(categories ?? []).map((c) => (
            <div key={c.id} className="space-y-2 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <CategoryEditForm category={c as Category} />
              <form action={deleteCategoryForm} className="flex justify-end">
                <input type="hidden" name="id" value={c.id} />
                <button type="submit" className="text-xs font-semibold text-rose-300 hover:text-rose-200">
                  Delete
                </button>
              </form>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
