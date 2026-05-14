import { getCartItemCount } from "@/lib/data/session";
import { SiteShell } from "@/components/layout/SiteShell";
import { getCurrentUser } from "@/lib/auth/user";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [cartCount, user] = await Promise.all([getCartItemCount(), getCurrentUser()]);
  const siteUser = user?.email ? { email: user.email } : null;
  return (
    <SiteShell cartCount={cartCount} user={siteUser}>
      {children}
    </SiteShell>
  );
}
