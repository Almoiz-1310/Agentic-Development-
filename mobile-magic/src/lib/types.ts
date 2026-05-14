export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  display_order: number;
};

export type Product = {
  id: string;
  category_id: string | null;
  name: string;
  slug: string;
  description: string | null;
  specs: Record<string, string>;
  price_cents: number;
  compare_at_price_cents: number | null;
  discount_percent: number;
  rating: number;
  review_count: number;
  stock: number;
  brand: string | null;
  offer_label: string | null;
  is_featured: boolean;
  is_trending: boolean;
  is_best_seller: boolean;
  primary_image_url: string | null;
  categories?: Pick<Category, "name" | "slug"> | null;
};

export type ProductImage = {
  id: string;
  product_id: string;
  url: string;
  sort_order: number;
  is_primary: boolean;
};
