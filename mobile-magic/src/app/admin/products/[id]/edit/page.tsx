import { notFound } from "next/navigation";
import { AdminNav } from "@/components/admin/AdminNav";
import { ProductEditForm } from "@/components/admin/ProductEditForm";
import { createClient } from "@/lib/supabase/server";
import { getProductImages } from "@/lib/data/catalog";
import type { Category, Product } from "@/lib/types";

type Props = { params: Promise<{ id: string }> };

export default async function EditProductPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  const [{ data: product }, { data: categories }, images] = await Promise.all([
    supabase.from("products").select("*").eq("id", id).maybeSingle(),
    supabase.from("categories").select("*").order("display_order"),
    getProductImages(id),
  ]);

  if (!product) notFound();

  const galleryUrls = images.map((i) => i.url);

  return (
    <div className="min-h-screen bg-slate-950">
      <AdminNav />
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-10">
        <h1 className="text-3xl font-semibold text-white">Edit product</h1>
        <ProductEditForm
          product={product as unknown as Product}
          categories={(categories ?? []) as Category[]}
          galleryUrls={galleryUrls}
        />
      </div>
    </div>
  );
}
