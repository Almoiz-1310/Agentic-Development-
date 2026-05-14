"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createServiceClient } from "@/lib/supabase/service";

export type ProductFormState = { error: string | null };

function parseSpecs(raw: string): Record<string, string> {
  try {
    const v = JSON.parse(raw);
    return typeof v === "object" && v !== null ? (v as Record<string, string>) : {};
  } catch {
    return {};
  }
}

export async function createProductForm(
  _prev: ProductFormState | null,
  formData: FormData
): Promise<ProductFormState> {
  const supabase = createServiceClient();
  const name = String(formData.get("name") ?? "").trim();
  const slug = String(formData.get("slug") ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-");
  const categoryId = String(formData.get("category_id") ?? "") || null;
  if (!name || !slug) return { error: "Name and slug required" };

  const price_cents = Math.round(Number(formData.get("price") ?? 0) * 100);
  const compareRaw = formData.get("compare_at_price");
  const compare_at_price_cents =
    compareRaw && String(compareRaw).trim() !== ""
      ? Math.round(Number(compareRaw) * 100)
      : null;

  const { data: inserted, error } = await supabase
    .from("products")
    .insert({
      category_id: categoryId,
      name,
      slug,
      description: String(formData.get("description") ?? "") || null,
      specs: parseSpecs(String(formData.get("specs") ?? "{}")),
      price_cents,
      compare_at_price_cents,
      discount_percent: Number(formData.get("discount_percent") ?? 0) || 0,
      rating: Number(formData.get("rating") ?? 4.5) || 4.5,
      review_count: Number(formData.get("review_count") ?? 0) || 0,
      stock: Number(formData.get("stock") ?? 0) || 0,
      brand: String(formData.get("brand") ?? "") || null,
      offer_label: String(formData.get("offer_label") ?? "") || null,
      is_featured: formData.get("is_featured") === "on",
      is_trending: formData.get("is_trending") === "on",
      is_best_seller: formData.get("is_best_seller") === "on",
      primary_image_url: String(formData.get("primary_image_url") ?? "") || null,
    })
    .select("id")
    .single();

  if (error) return { error: error.message };
  const productId = inserted.id;

  const extraUrls = String(formData.get("gallery_urls") ?? "")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
  let order = 0;
  for (const url of extraUrls) {
    const { error: gErr } = await supabase.from("product_images").insert({
      product_id: productId,
      url,
      sort_order: order++,
      is_primary: false,
    });
    if (gErr) return { error: gErr.message };
  }

  revalidatePath("/admin/products");
  revalidatePath("/products");
  revalidatePath("/");
  redirect("/admin/products");
}

export async function updateProductForm(
  _prev: ProductFormState | null,
  formData: FormData
): Promise<ProductFormState> {
  const id = String(formData.get("id") ?? "");
  if (!id) return { error: "Missing product id" };

  const supabase = createServiceClient();
  const price_cents = Math.round(Number(formData.get("price") ?? 0) * 100);
  const compareRaw = formData.get("compare_at_price");
  const compare_at_price_cents =
    compareRaw && String(compareRaw).trim() !== ""
      ? Math.round(Number(compareRaw) * 100)
      : null;

  const { error } = await supabase
    .from("products")
    .update({
      category_id: String(formData.get("category_id") ?? "") || null,
      name: String(formData.get("name") ?? "").trim(),
      slug: String(formData.get("slug") ?? "")
        .trim()
        .toLowerCase()
        .replace(/\s+/g, "-"),
      description: String(formData.get("description") ?? "") || null,
      specs: parseSpecs(String(formData.get("specs") ?? "{}")),
      price_cents,
      compare_at_price_cents,
      discount_percent: Number(formData.get("discount_percent") ?? 0) || 0,
      rating: Number(formData.get("rating") ?? 4.5) || 4.5,
      review_count: Number(formData.get("review_count") ?? 0) || 0,
      stock: Number(formData.get("stock") ?? 0) || 0,
      brand: String(formData.get("brand") ?? "") || null,
      offer_label: String(formData.get("offer_label") ?? "") || null,
      is_featured: formData.get("is_featured") === "on",
      is_trending: formData.get("is_trending") === "on",
      is_best_seller: formData.get("is_best_seller") === "on",
      primary_image_url: String(formData.get("primary_image_url") ?? "") || null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) return { error: error.message };

  if (formData.get("replace_gallery") === "on") {
    await supabase.from("product_images").delete().eq("product_id", id);
    const extraUrls = String(formData.get("gallery_urls") ?? "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    let order = 0;
    for (const url of extraUrls) {
      const { error: gErr } = await supabase.from("product_images").insert({
        product_id: id,
        url,
        sort_order: order++,
        is_primary: false,
      });
      if (gErr) return { error: gErr.message };
    }
  }

  const slug = String(formData.get("slug") ?? "").trim();
  revalidatePath("/admin/products");
  revalidatePath("/products");
  revalidatePath("/");
  if (slug) revalidatePath(`/products/${slug}`);
  redirect("/admin/products");
}

export async function deleteProductForm(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const supabase = createServiceClient();
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) return;
  revalidatePath("/admin/products");
  revalidatePath("/admin/categories");
  revalidatePath("/products");
  revalidatePath("/");
}

export async function uploadProductImage(formData: FormData) {
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) return { error: "No file" };
  const supabase = createServiceClient();
  const ext = file.name.split(".").pop() || "jpg";
  const path = `uploads/${crypto.randomUUID()}.${ext}`;
  const buf = Buffer.from(await file.arrayBuffer());
  const { error } = await supabase.storage.from("product-images").upload(path, buf, {
    contentType: file.type || "image/jpeg",
    upsert: true,
  });
  if (error) return { error: error.message };
  const {
    data: { publicUrl },
  } = supabase.storage.from("product-images").getPublicUrl(path);
  return { ok: true, publicUrl };
}
