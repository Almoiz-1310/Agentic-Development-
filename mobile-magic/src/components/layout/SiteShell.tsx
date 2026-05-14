import type { ReactNode } from "react";
import Link from "next/link";
import { Menu, Search, ShoppingBag, Heart, User } from "lucide-react";
import { signOut } from "@/app/actions/auth";

export type SiteUser = { email: string };

export function SiteHeader({ cartCount = 0, user = null }: { cartCount?: number; user?: SiteUser | null }) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <details className="relative lg:hidden">
          <summary className="list-none [&::-webkit-details-marker]:hidden">
            <span className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white">
              <Menu className="h-5 w-5" />
            </span>
          </summary>
          <nav className="absolute left-0 top-12 w-56 rounded-2xl border border-white/10 bg-slate-950/95 p-3 shadow-2xl backdrop-blur">
            <NavLinks vertical user={user} />
          </nav>
        </details>

        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 text-sm font-black text-slate-950">
            MM
          </span>
          <span className="text-lg font-semibold tracking-tight text-white">
            Mobile<span className="text-cyan-300">Magic</span>
          </span>
        </Link>

        <form action="/products" method="get" className="hidden flex-1 md:block">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              name="q"
              placeholder="Search mobiles, TVs, appliances…"
              className="w-full rounded-full border border-white/10 bg-white/[0.06] py-2.5 pl-10 pr-4 text-sm text-white outline-none ring-cyan-400/30 placeholder:text-slate-500 focus:ring-2"
            />
          </div>
        </form>

        <nav className="ml-auto hidden items-center gap-6 lg:flex">
          <NavLinks user={user} />
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {user ? (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                href="/account"
                className="inline-flex max-w-[140px] items-center gap-1.5 truncate rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-cyan-400/40"
                title={user.email}
              >
                <User className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
                <span className="truncate">{user.email.split("@")[0]}</span>
              </Link>
              <form action={signOut}>
                <button
                  type="submit"
                  className="rounded-full border border-white/10 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:border-rose-400/40 hover:text-rose-200"
                >
                  Log out
                </button>
              </form>
            </div>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                href="/login"
                className="rounded-full border border-white/10 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
              >
                Sign in
              </Link>
              <Link
                href="/signup"
                className="rounded-full bg-cyan-400/90 px-3 py-2 text-xs font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                Sign up
              </Link>
            </div>
          )}
          <Link
            href="/wishlist"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition hover:border-cyan-400/40"
            aria-label="Wishlist"
          >
            <Heart className="h-5 w-5" />
          </Link>
          <Link
            href="/cart"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition hover:border-cyan-400/40"
            aria-label="Cart"
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 ? (
              <span className="absolute -right-1 -top-1 min-w-[18px] rounded-full bg-cyan-400 px-1 text-center text-[10px] font-bold text-slate-950">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            ) : null}
          </Link>
        </div>
      </div>
      <form action="/products" method="get" className="border-t border-white/5 px-4 py-2 md:hidden">
        <div className="relative mx-auto max-w-7xl">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            name="q"
            placeholder="Search products…"
            className="w-full rounded-full border border-white/10 bg-white/[0.06] py-2 pl-10 pr-4 text-sm text-white outline-none ring-cyan-400/30 placeholder:text-slate-500 focus:ring-2"
          />
        </div>
      </form>
    </header>
  );
}

function NavLinks({ vertical, user }: { vertical?: boolean; user?: SiteUser | null }) {
  const cls = vertical ? "flex flex-col gap-2 text-sm" : "flex items-center gap-6 text-sm font-medium";
  const linkCls =
    "text-slate-200 transition hover:text-white " + (vertical ? "rounded-lg px-2 py-2 hover:bg-white/5" : "");
  return (
    <div className={cls}>
      <Link className={linkCls} href="/products">
        Shop
      </Link>
      <Link className={linkCls} href="/products?category=smartphones">
        Smartphones
      </Link>
      <Link className={linkCls} href="/products?category=televisions">
        TVs
      </Link>
      <Link className={linkCls} href="/products?category=home-appliances">
        Appliances
      </Link>
      <Link className={linkCls} href="/admin">
        Admin
      </Link>
      {vertical ? (
        <div className="mt-2 border-t border-white/10 pt-2">
          {user ? (
            <>
              <Link className={linkCls} href="/account">
                Account
              </Link>
              <form action={signOut} className="px-2 py-2">
                <button type="submit" className="text-sm font-semibold text-rose-300 hover:text-rose-200">
                  Log out
                </button>
              </form>
            </>
          ) : (
            <>
              <Link className={linkCls} href="/login">
                Sign in
              </Link>
              <Link className={linkCls} href="/signup">
                Sign up
              </Link>
            </>
          )}
        </div>
      ) : null}
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-lg font-semibold text-white">
            Mobile<span className="text-cyan-300">Magic</span>
          </p>
          <p className="mt-3 text-sm text-slate-400">
            Premium electronics shopping experience — mobiles, appliances, entertainment, and accessories.
          </p>
        </div>
        <FooterCol
          title="Shop"
          links={[
            ["All products", "/products"],
            ["Smartphones", "/products?category=smartphones"],
            ["Laptops", "/products?category=laptops"],
            ["TVs", "/products?category=televisions"],
          ]}
        />
        <FooterCol
          title="Support"
          links={[
            ["Track order", "#"],
            ["Warranty info", "#"],
            ["Returns", "#"],
            ["Contact", "#"],
          ]}
        />
        <FooterCol
          title="Company"
          links={[
            ["About", "#"],
            ["Careers", "#"],
            ["Stores", "#"],
            ["Terms", "#"],
          ]}
        />
      </div>
      <div className="border-t border-white/5 py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Mobile Magic. Demo storefront for HEA-7.
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <p className="text-sm font-semibold uppercase tracking-wide text-slate-300">{title}</p>
      <ul className="mt-4 space-y-2 text-sm text-slate-400">
        {links.map(([label, href]) => (
          <li key={label}>
            <Link href={href} className="transition hover:text-white">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteShell({
  children,
  cartCount,
  user = null,
}: {
  children: ReactNode;
  cartCount?: number;
  user?: SiteUser | null;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100">
      <SiteHeader cartCount={cartCount} user={user} />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
