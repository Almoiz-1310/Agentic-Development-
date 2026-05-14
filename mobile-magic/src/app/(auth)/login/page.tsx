import Link from "next/link";
import { LoginForm } from "@/components/auth/LoginForm";

type Props = { searchParams: Promise<{ next?: string }> };

export default async function LoginPage({ searchParams }: Props) {
  const sp = await searchParams;
  const nextPath = sp.next && sp.next.startsWith("/") ? sp.next : "/";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Sign in</h1>
        <p className="mt-2 text-sm text-slate-400">Use your email and password to access your cart and wishlist.</p>
      </div>
      <LoginForm nextPath={nextPath} />
      <p className="text-center text-sm text-slate-500">
        No account?{" "}
        <Link href={`/signup?next=${encodeURIComponent(nextPath)}`} className="font-semibold text-cyan-300 hover:text-cyan-200">
          Create one
        </Link>
      </p>
    </div>
  );
}
