"use client";

import { useFormState, useFormStatus } from "react-dom";
import { adminLogin, type AdminLoginState } from "@/app/actions/admin";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-full bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:opacity-60"
    >
      {pending ? "Signing in…" : "Continue"}
    </button>
  );
}

export function AdminLoginForm({ nextPath }: { nextPath: string }) {
  const [state, formAction] = useFormState<AdminLoginState | null, FormData>(adminLogin, { error: null });

  return (
    <form action={formAction} className="mx-auto flex max-w-md flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-8">
      <input type="hidden" name="next" value={nextPath} />
      <div>
        <h1 className="text-2xl font-semibold text-white">Admin sign-in</h1>
        <p className="mt-2 text-sm text-slate-400">
          Password is set via <code className="text-cyan-300">ADMIN_PASSWORD</code> in your environment.
        </p>
      </div>
      <label className="block text-sm text-slate-300">
        Password
        <input
          name="password"
          type="password"
          required
          className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-white outline-none ring-cyan-400/40 focus:ring-2"
        />
      </label>
      {state?.error ? <p className="text-sm text-rose-400">{state.error}</p> : null}
      <SubmitButton />
    </form>
  );
}
