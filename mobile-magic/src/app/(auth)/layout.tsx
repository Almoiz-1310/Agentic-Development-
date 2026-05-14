import type { ReactNode } from "react";
import Link from "next/link";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 text-slate-100">
      <div className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-4 py-12">
        <Link href="/" className="mb-10 flex items-center justify-center gap-2 text-slate-400 transition hover:text-white">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 text-sm font-black text-slate-950">
            MM
          </span>
          <span className="text-sm font-semibold tracking-tight">Mobile Magic</span>
        </Link>
        {children}
      </div>
    </div>
  );
}
