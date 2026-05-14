import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/auth/user";

export default async function AccountPage() {
  const user = await getCurrentUser();
  if (!user?.email) {
    redirect("/login?next=/account");
  }

  const supabase = await createClient();
  const { data: profile } = await supabase.from("profiles").select("full_name,email,avatar_url,created_at").eq("id", user.id).maybeSingle();

  return (
    <div className="mx-auto max-w-2xl space-y-8 px-4 py-10 sm:px-6">
      <div>
        <h1 className="text-3xl font-semibold text-white">Your account</h1>
        <p className="mt-2 text-sm text-slate-400">Profile from Supabase Auth and the public profiles table.</p>
      </div>
      <div className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
        <dl className="space-y-3 text-sm">
          <div className="flex justify-between gap-4 border-b border-white/5 py-2">
            <dt className="text-slate-500">Email</dt>
            <dd className="text-right font-medium text-white">{user.email}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-white/5 py-2">
            <dt className="text-slate-500">Name</dt>
            <dd className="text-right font-medium text-white">{profile?.full_name || "—"}</dd>
          </div>
          <div className="flex justify-between gap-4 py-2">
            <dt className="text-slate-500">Member since</dt>
            <dd className="text-right font-medium text-white">
              {profile?.created_at ? new Date(profile.created_at).toLocaleDateString() : "—"}
            </dd>
          </div>
        </dl>
      </div>
      <Link href="/products" className="inline-flex text-sm font-semibold text-cyan-300 hover:text-cyan-200">
        ← Continue shopping
      </Link>
    </div>
  );
}
