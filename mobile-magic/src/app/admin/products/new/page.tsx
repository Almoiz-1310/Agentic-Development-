import { AdminNav } from "@/components/admin/AdminNav";
import { ProductCreateForm } from "@/components/admin/ProductCreateForm";
import { createClient } from "@/lib/supabase/server";
import type { Category } from "@/lib/types";

export default async function NewProductPage() {
  const supabase = await createClient();
  const { data: categories } = await supabase.from("categories").select("*").order("display_order");

  return (
    <div className="min-h-screen bg-slate-950">
      <AdminNav />
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-10">
        <h1 className="text-3xl font-semibold text-white">New product</h1>
        <ProductCreateForm categories={(categories ?? []) as Category[]} />
      </div>
    </div>
  );
}
