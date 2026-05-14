import { AdminLoginForm } from "@/components/admin/AdminLoginForm";

type Props = { searchParams: Promise<{ next?: string }> };

export default async function AdminLoginPage({ searchParams }: Props) {
  const sp = await searchParams;
  const nextPath = sp.next && sp.next.startsWith("/") ? sp.next : "/admin";

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-4 py-16">
      <AdminLoginForm nextPath={nextPath} />
    </div>
  );
}
