import { createClient } from "@/lib/supabase/server";
import type { Category, Product } from "@/lib/types";

const productSelect =
  "id,category_id,name,slug,description,specs,price_cents,compare_at_price_cents,discount_percent,rating,review_count,stock,brand,offer_label,is_featured,is_trending,is_best_seller,primary_image_url,categories(name,slug)";

export async function getCategories(): Promise<Category[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("categories")
    .select("id,name,slug,description,image_url,display_order")
    .order("display_order", { ascending: true });
  if (error) {
    console.error(error);
    return [];
  }
  return (data ?? []) as Category[];
}

export async function getProducts(options: {
  categorySlug?: string;
  q?: string;
  sort?: "new" | "price_asc" | "price_desc" | "rating";
  limit?: number;
}): Promise<Product[]> {
  const supabase = await createClient();
  const select =
    options.categorySlug != null && options.categorySlug !== ""
      ? `${productSelect.split(",categories")[0]},categories!inner(name,slug)`
      : productSelect;

  let q = supabase.from("products").select(select);

  if (options.categorySlug) {
    q = q.eq("categories.slug", options.categorySlug);
  }
  if (options.q && options.q.length > 0) {
    const p = `%${options.q}%`;
    q = q.or(`name.ilike.${p},brand.ilike.${p},description.ilike.${p}`);
  }

  const sort = options.sort ?? "new";
  if (sort === "price_asc") q = q.order("price_cents", { ascending: true });
  else if (sort === "price_desc") q = q.order("price_cents", { ascending: false });
  else if (sort === "rating") q = q.order("rating", { ascending: false });
  else q = q.order("created_at", { ascending: false });

  if (options.limit) q = q.limit(options.limit);

  const { data, error } = await q;
  if (error) {
    console.error(error);
    return [];
  }
  return (data ?? []) as unknown as Product[];
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select(productSelect)
    .eq("slug", slug)
    .maybeSingle();
  if (error || !data) {
    if (error) console.error(error);
    return null;
  }
  return data as unknown as Product;
}

export async function getProductImages(productId: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("product_images")
    .select("id,product_id,url,sort_order,is_primary")
    .eq("product_id", productId)
    .order("sort_order", { ascending: true });
  return data ?? [];
}

export async function getRelatedProducts(categoryId: string | null, excludeId: string, limit = 6) {
  if (!categoryId) return [];
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select(productSelect)
    .eq("category_id", categoryId)
    .neq("id", excludeId)
    .limit(limit);
  return (data ?? []) as unknown as Product[];
}

export async function getFeaturedProducts(limit = 8) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select(productSelect)
    .eq("is_featured", true)
    .limit(limit);
  return (data ?? []) as unknown as Product[];
}

export async function getTrendingProducts(limit = 8) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select(productSelect)
    .eq("is_trending", true)
    .limit(limit);
  return (data ?? []) as unknown as Product[];
}

export async function getBestSellers(limit = 8) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select(productSelect)
    .eq("is_best_seller", true)
    .limit(limit);
  return (data ?? []) as unknown as Product[];
}

export async function getCartWithProducts(scope: { userId: string } | { sessionId: string }) {
  const { createServiceClient } = await import("@/lib/supabase/service");
  const supabase = createServiceClient();
  let q = supabase.from("cart_items").select("product_id,quantity");
  if ("userId" in scope) {
    q = q.eq("user_id", scope.userId);
  } else {
    q = q.eq("session_id", scope.sessionId).is("user_id", null);
  }
  const { data: items } = await q;
  if (!items?.length) return [];
  const ids = items.map((i) => i.product_id);
  const { data: products } = await supabase.from("products").select(productSelect).in("id", ids);
  const map = new Map((products ?? []).map((p) => [p.id, p as unknown as Product]));
  return items
    .map((i) => {
      const p = map.get(i.product_id);
      if (!p) return null;
      return { product: p, quantity: i.quantity };
    })
    .filter(Boolean) as { product: Product; quantity: number }[];
}

export async function getWishlistProducts(scope: { userId: string } | { sessionId: string }) {
  const { createServiceClient } = await import("@/lib/supabase/service");
  const supabase = createServiceClient();
  let q = supabase.from("wishlist_items").select("product_id");
  if ("userId" in scope) {
    q = q.eq("user_id", scope.userId);
  } else {
    q = q.eq("session_id", scope.sessionId).is("user_id", null);
  }
  const { data: items } = await q;
  if (!items?.length) return [];
  const ids = items.map((i) => i.product_id);
  const { data: products } = await supabase.from("products").select(productSelect).in("id", ids);
  return (products ?? []) as unknown as Product[];
}

export async function getWishlistIds(scope: { userId: string } | { sessionId: string }): Promise<Set<string>> {
  const { createServiceClient } = await import("@/lib/supabase/service");
  const supabase = createServiceClient();
  let q = supabase.from("wishlist_items").select("product_id");
  if ("userId" in scope) {
    q = q.eq("user_id", scope.userId);
  } else {
    q = q.eq("session_id", scope.sessionId).is("user_id", null);
  }
  const { data } = await q;
  return new Set((data ?? []).map((r) => r.product_id));
}

export async function getRecentlyViewed(scope: { userId: string } | { sessionId: string }, limit = 8) {
  const { createServiceClient } = await import("@/lib/supabase/service");
  const supabase = createServiceClient();
  let q = supabase.from("recently_viewed").select("product_id,viewed_at");
  if ("userId" in scope) {
    q = q.eq("user_id", scope.userId);
  } else {
    q = q.eq("session_id", scope.sessionId).is("user_id", null);
  }
  const { data: rows } = await q.order("viewed_at", { ascending: false }).limit(limit);
  if (!rows?.length) return [];
  const ids = rows.map((r) => r.product_id);
  const { data: products } = await supabase.from("products").select(productSelect).in("id", ids);
  const map = new Map((products ?? []).map((p) => [p.id, p as unknown as Product]));
  return rows.map((r) => map.get(r.product_id)).filter(Boolean) as Product[];
}
