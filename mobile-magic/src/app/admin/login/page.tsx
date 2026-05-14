import { redirect } from "next/navigation";

type Props = { searchParams: Promise<{ next?: string }> };

export default async function LegacyAdminLoginRedirect({ searchParams }: Props) {
  const sp = await searchParams;
  const next = sp.next && sp.next.startsWith("/") ? sp.next : "/admin";
  redirect(`/login?next=${encodeURIComponent(next)}`);
}
