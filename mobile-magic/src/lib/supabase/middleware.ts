import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest): Promise<NextResponse> {
  let supabaseResponse = NextResponse.next({ request });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    return supabaseResponse;
  }

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options)
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const path = request.nextUrl.pathname;

  if (!request.cookies.get("mm_session")?.value) {
    supabaseResponse.cookies.set("mm_session", crypto.randomUUID(), {
      path: "/",
      maxAge: 60 * 60 * 24 * 400,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });
  }

  const needsStoreAuth =
    path === "/cart" || path.startsWith("/cart/") || path === "/wishlist" || path.startsWith("/wishlist/");

  if (needsStoreAuth && !user) {
    const u = new URL("/login", request.url);
    u.searchParams.set("next", path);
    return NextResponse.redirect(u);
  }

  if (path === "/account" || path.startsWith("/account/")) {
    if (!user) {
      const u = new URL("/login", request.url);
      u.searchParams.set("next", path);
      return NextResponse.redirect(u);
    }
  }

  if (path.startsWith("/admin/login")) {
    const next = request.nextUrl.searchParams.get("next");
    const safe = next && next.startsWith("/") ? next : "/admin";
    const u = new URL("/login", request.url);
    u.searchParams.set("next", safe);
    return NextResponse.redirect(u);
  }

  if (path.startsWith("/admin")) {
    if (!user) {
      const u = new URL("/login", request.url);
      u.searchParams.set("next", path);
      return NextResponse.redirect(u);
    }
  }

  return supabaseResponse;
}
