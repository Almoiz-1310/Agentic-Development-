"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createServiceClient } from "@/lib/supabase/service";

export type CategoryFormState = { error: string | null };

export async function createCategoryForm(
  _prev: CategoryFormState | null,
  formData: FormData
): Promise<CategoryFormState> {
  const supabase = createServiceClient();
  const name = String(formData.get("name") ?? "").trim();
  const slug = String(formData.get("slug") ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-");
  if (!name || !slug) return { error: "Name and slug required" };
  const { error } = await supabase.from("categories").insert({
    name,
    slug,
    description: String(formData.get("description") ?? "") || null,
    image_url: String(formData.get("image_url") ?? "") || null,
    display_order: Number(formData.get("display_order") ?? 0) || 0,
  });
  if (error) return { error: error.message };
  revalidatePath("/admin/categories");
  revalidatePath("/");
  revalidatePath("/products");
  redirect("/admin/categories");
}

export async function updateCategoryForm(
  _prev: CategoryFormState | null,
  formData: FormData
): Promise<CategoryFormState> {
  const id = String(formData.get("id") ?? "");
  if (!id) return { error: "Missing category id" };
  const supabase = createServiceClient();
  const { error } = await supabase
    .from("categories")
    .update({
      name: String(formData.get("name") ?? "").trim(),
      slug: String(formData.get("slug") ?? "")
        .trim()
        .toLowerCase()
        .replace(/\s+/g, "-"),
      description: String(formData.get("description") ?? "") || null,
      image_url: String(formData.get("image_url") ?? "") || null,
      display_order: Number(formData.get("display_order") ?? 0) || 0,
    })
    .eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/admin/categories");
  revalidatePath("/");
  revalidatePath("/products");
  redirect("/admin/categories");
}

export async function deleteCategoryForm(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const supabase = createServiceClient();
  const { error } = await supabase.from("categories").delete().eq("id", id);
  if (error) return;
  revalidatePath("/admin/categories");
  revalidatePath("/");
  revalidatePath("/products");
}
