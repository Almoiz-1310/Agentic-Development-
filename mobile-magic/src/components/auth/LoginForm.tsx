"use client";

import { useFormState, useFormStatus } from "react-dom";
import { signInWithPassword, type AuthFormState } from "@/app/actions/auth";

function Submit({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-full bg-cyan-400 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:opacity-60"
    >
      {pending ? "Signing in…" : label}
    </button>
  );
}

export function LoginForm({ nextPath }: { nextPath: string }) {
  const [state, formAction] = useFormState<AuthFormState | null, FormData>(signInWithPassword, { error: null });

  return (
    <form action={formAction} className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.04] p-6 shadow-xl backdrop-blur">
      <input type="hidden" name="next" value={nextPath} />
      <label className="block text-sm text-slate-300">
        Email
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2.5 text-white outline-none ring-cyan-400/40 focus:ring-2"
        />
      </label>
      <label className="block text-sm text-slate-300">
        Password
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2.5 text-white outline-none ring-cyan-400/40 focus:ring-2"
        />
      </label>
      {state?.error ? <p className="text-sm text-rose-400">{state.error}</p> : null}
      {state?.success ? <p className="text-sm text-emerald-400">{state.success}</p> : null}
      <Submit label="Sign in" />
    </form>
  );
}
