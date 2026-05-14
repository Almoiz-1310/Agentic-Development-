"use client";

import { useFormState, useFormStatus } from "react-dom";
import { createCategoryForm, type CategoryFormState } from "@/app/actions/categories";

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-full bg-cyan-400 px-5 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-300 disabled:opacity-60"
    >
      {pending ? "Saving…" : "Add category"}
    </button>
  );
}

export function CategoryCreateForm() {
  const [state, formAction] = useFormState<CategoryFormState | null, FormData>(createCategoryForm, {
    error: null,
  });

  return (
    <form action={formAction} className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
      <h2 className="text-lg font-semibold text-white">New category</h2>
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
        Description
        <textarea name="description" rows={2} className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-white" />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm text-slate-300">
          Image URL
          <input name="image_url" type="url" className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-white" />
        </label>
        <label className="text-sm text-slate-300">
          Display order
          <input name="display_order" type="number" defaultValue={0} className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-white" />
        </label>
      </div>
      <Submit />
    </form>
  );
}
