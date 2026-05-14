"use client";

import { useFormState, useFormStatus } from "react-dom";
import { updateProductForm, deleteProductForm, type ProductFormState } from "@/app/actions/products-admin";
import type { Category, Product } from "@/lib/types";

function Submit({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-full bg-cyan-400 px-6 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-300 disabled:opacity-60"
    >
      {pending ? "Saving…" : label}
    </button>
  );
}

export function ProductEditForm({
  product,
  categories,
  galleryUrls,
}: {
  product: Product;
  categories: Category[];
  galleryUrls: string[];
}) {
  const [state, formAction] = useFormState<ProductFormState | null, FormData>(updateProductForm, {
    error: null,
  });

  const price = product.price_cents / 100;
  const compare = product.compare_at_price_cents ? product.compare_at_price_cents / 100 : "";

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <form action={formAction} className="space-y-5 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
        <input type="hidden" name="id" value={product.id} />
        {state?.error ? <p className="text-sm text-rose-400">{state.error}</p> : null}
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm text-slate-300">
            Name *
            <input
              name="name"
              required
              defaultValue={product.name}
              className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-white"
            />
          </label>
          <label className="text-sm text-slate-300">
            Slug *
            <input
              name="slug"
              required
              defaultValue={product.slug}
              className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-white"
            />
          </label>
        </div>
        <label className="block text-sm text-slate-300">
          Category
          <select
            name="category_id"
            defaultValue={product.category_id ?? ""}
            className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-white"
          >
            <option value="">—</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm text-slate-300">
          Description
          <textarea
            name="description"
            rows={4}
            defaultValue={product.description ?? ""}
            className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-white"
          />
        </label>
        <label className="block text-sm text-slate-300">
          Specs (JSON)
          <textarea
            name="specs"
            rows={5}
            defaultValue={JSON.stringify(product.specs ?? {}, null, 2)}
            className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 font-mono text-xs text-white"
          />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm text-slate-300">
            Price (INR) *
            <input
              name="price"
              type="number"
              min={0}
              step={1}
              required
              defaultValue={Math.round(price)}
              className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-white"
            />
          </label>
          <label className="text-sm text-slate-300">
            Compare-at price
            <input
              name="compare_at_price"
              type="number"
              min={0}
              step={1}
              defaultValue={compare === "" ? "" : compare}
              className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-white"
            />
          </label>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="text-sm text-slate-300">
            Discount %
            <input
              name="discount_percent"
              type="number"
              min={0}
              max={100}
              defaultValue={product.discount_percent}
              className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-white"
            />
          </label>
          <label className="text-sm text-slate-300">
            Rating
            <input
              name="rating"
              type="number"
              step={0.1}
              min={0}
              max={5}
              defaultValue={product.rating}
              className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-white"
            />
          </label>
          <label className="text-sm text-slate-300">
            Reviews
            <input
              name="review_count"
              type="number"
              min={0}
              defaultValue={product.review_count}
              className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-white"
            />
          </label>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm text-slate-300">
            Stock
            <input
              name="stock"
              type="number"
              min={0}
              defaultValue={product.stock}
              className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-white"
            />
          </label>
          <label className="text-sm text-slate-300">
            Brand
            <input name="brand" defaultValue={product.brand ?? ""} className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-white" />
          </label>
        </div>
        <label className="block text-sm text-slate-300">
          Offer label
          <input name="offer_label" defaultValue={product.offer_label ?? ""} className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-white" />
        </label>
        <label className="block text-sm text-slate-300">
          Primary image URL
          <input
            name="primary_image_url"
            type="url"
            defaultValue={product.primary_image_url ?? ""}
            className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-white"
          />
        </label>
        <label className="inline-flex items-center gap-2 text-sm text-slate-300">
          <input type="checkbox" name="replace_gallery" className="rounded border-white/20" />
          Replace gallery with lines below
        </label>
        <label className="block text-sm text-slate-300">
          Gallery URLs (one per line)
          <textarea
            name="gallery_urls"
            rows={3}
            defaultValue={galleryUrls.join("\n")}
            className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 font-mono text-xs text-white"
          />
        </label>
        <div className="flex flex-wrap gap-4 text-sm text-slate-300">
          <label className="inline-flex items-center gap-2">
            <input type="checkbox" name="is_featured" defaultChecked={product.is_featured} className="rounded border-white/20" />
            Featured
          </label>
          <label className="inline-flex items-center gap-2">
            <input type="checkbox" name="is_trending" defaultChecked={product.is_trending} className="rounded border-white/20" />
            Trending
          </label>
          <label className="inline-flex items-center gap-2">
            <input type="checkbox" name="is_best_seller" defaultChecked={product.is_best_seller} className="rounded border-white/20" />
            Best seller
          </label>
        </div>
        <Submit label="Save changes" />
      </form>

      <form action={deleteProductForm} className="rounded-2xl border border-rose-500/30 bg-rose-950/20 p-6">
        <input type="hidden" name="id" value={product.id} />
        <h2 className="text-lg font-semibold text-rose-200">Danger zone</h2>
        <p className="mt-2 text-sm text-slate-400">Deleting removes gallery rows via cascade.</p>
        <button type="submit" className="mt-4 rounded-full border border-rose-400/60 px-5 py-2 text-sm font-semibold text-rose-100 hover:bg-rose-500/20">
          Delete product
        </button>
      </form>
    </div>
  );
}
