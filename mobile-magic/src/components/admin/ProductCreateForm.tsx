"use client";

import { useFormState, useFormStatus } from "react-dom";
import { createProductForm, type ProductFormState } from "@/app/actions/products-admin";
import type { Category } from "@/lib/types";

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

export function ProductCreateForm({ categories }: { categories: Category[] }) {
  const [state, formAction] = useFormState<ProductFormState | null, FormData>(createProductForm, {
    error: null,
  });

  return (
    <form action={formAction} className="mx-auto max-w-3xl space-y-5 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
      {state?.error ? <p className="text-sm text-rose-400">{state.error}</p> : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm text-slate-300">
          Name *
          <input name="name" required className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-white" />
        </label>
        <label className="text-sm text-slate-300">
          Slug *
          <input name="slug" required className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-white" />
        </label>
      </div>
      <label className="block text-sm text-slate-300">
        Category
        <select name="category_id" className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-white">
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
        <textarea name="description" rows={4} className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-white" />
      </label>
      <label className="block text-sm text-slate-300">
        Specs (JSON object)
        <textarea
          name="specs"
          rows={4}
          defaultValue={'{"display":"6.7 inch OLED","storage":"256GB"}'}
          className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 font-mono text-xs text-white"
        />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm text-slate-300">
          Price (INR, whole rupees) *
          <input name="price" type="number" min={0} step={1} required defaultValue={9999} className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-white" />
        </label>
        <label className="text-sm text-slate-300">
          Compare-at price (optional)
          <input name="compare_at_price" type="number" min={0} step={1} className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-white" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="text-sm text-slate-300">
          Discount %
          <input name="discount_percent" type="number" min={0} max={100} defaultValue={0} className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-white" />
        </label>
        <label className="text-sm text-slate-300">
          Rating
          <input name="rating" type="number" step={0.1} min={0} max={5} defaultValue={4.5} className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-white" />
        </label>
        <label className="text-sm text-slate-300">
          Reviews
          <input name="review_count" type="number" min={0} defaultValue={0} className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-white" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm text-slate-300">
          Stock
          <input name="stock" type="number" min={0} defaultValue={10} className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-white" />
        </label>
        <label className="text-sm text-slate-300">
          Brand
          <input name="brand" className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-white" />
        </label>
      </div>
      <label className="block text-sm text-slate-300">
        Offer label
        <input name="offer_label" placeholder="Bank Offer" className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-white" />
      </label>
      <label className="block text-sm text-slate-300">
        Primary image URL
        <input name="primary_image_url" type="url" className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-white" />
      </label>
      <label className="block text-sm text-slate-300">
        Gallery URLs (one per line)
        <textarea name="gallery_urls" rows={3} className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 font-mono text-xs text-white" />
      </label>
      <div className="flex flex-wrap gap-4 text-sm text-slate-300">
        <label className="inline-flex items-center gap-2">
          <input type="checkbox" name="is_featured" className="rounded border-white/20" />
          Featured
        </label>
        <label className="inline-flex items-center gap-2">
          <input type="checkbox" name="is_trending" className="rounded border-white/20" />
          Trending
        </label>
        <label className="inline-flex items-center gap-2">
          <input type="checkbox" name="is_best_seller" className="rounded border-white/20" />
          Best seller
        </label>
      </div>
      <Submit label="Create product" />
    </form>
  );
}
