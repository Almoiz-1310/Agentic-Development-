import { getCartItemCount } from "@/lib/data/session";
import { SiteShell } from "@/components/layout/SiteShell";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const cartCount = await getCartItemCount();
  return <SiteShell cartCount={cartCount}>{children}</SiteShell>;
}
