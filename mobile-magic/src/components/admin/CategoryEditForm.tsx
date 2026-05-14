"use client";

import { useFormState, useFormStatus } from "react-dom";
import { updateCategoryForm, type CategoryFormState } from "@/app/actions/categories";
import type { Category } from "@/lib/types";

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="justify-self-end rounded-full bg-cyan-400/90 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-300 disabled:opacity-50"
    >
      {pending ? "Saving…" : "Save"}
    </button>
  );
}

export function CategoryEditForm({ category }: { category: Category }) {
  const [state, formAction] = useFormState<CategoryFormState | null, FormData>(updateCategoryForm, {
    error: null,
  });

  return (
    <form action={formAction} className="grid gap-3 sm:grid-cols-2">
      <input type="hidden" name="id" value={category.id} />
      {state?.error ? (
        <p className="text-xs text-rose-400 sm:col-span-2">{state.error}</p>
      ) : null}
      <label className="text-xs text-slate-400 sm:col-span-1">
        Name
        <input
          name="name"
          defaultValue={category.name}
          className="mt-1 block w-full rounded-lg border border-white/10 bg-slate-950 px-2 py-1.5 text-sm text-white"
        />
      </label>
      <label className="text-xs text-slate-400">
        Slug
        <input
          name="slug"
          defaultValue={category.slug}
          className="mt-1 block w-full rounded-lg border border-white/10 bg-slate-950 px-2 py-1.5 text-sm text-white"
        />
      </label>
      <label className="text-xs text-slate-400 sm:col-span-2">
        Image URL
        <input
          name="image_url"
          defaultValue={category.image_url ?? ""}
          className="mt-1 block w-full rounded-lg border border-white/10 bg-slate-950 px-2 py-1.5 text-sm text-white"
        />
      </label>
      <label className="text-xs text-slate-400 sm:col-span-2">
        Description
        <textarea
          name="description"
          rows={2}
          defaultValue={category.description ?? ""}
          className="mt-1 w-full rounded-lg border border-white/10 bg-slate-950 px-2 py-1.5 text-sm text-white"
        />
      </label>
      <label className="text-xs text-slate-400">
        Display order
        <input
          name="display_order"
          type="number"
          defaultValue={category.display_order}
          className="mt-1 block w-full rounded-lg border border-white/10 bg-slate-950 px-2 py-1.5 text-sm text-white"
        />
      </label>
      <Submit />
    </form>
  );
}
