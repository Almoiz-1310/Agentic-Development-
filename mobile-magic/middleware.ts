import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (path.startsWith("/admin") && !path.startsWith("/admin/login")) {
    if (request.cookies.get("mm_admin")?.value !== "1") {
      const u = new URL("/admin/login", request.url);
      u.searchParams.set("next", path);
      return NextResponse.redirect(u);
    }
  }

  const res = NextResponse.next();
  if (!request.cookies.get("mm_session")?.value) {
    res.cookies.set("mm_session", crypto.randomUUID(), {
      path: "/",
      maxAge: 60 * 60 * 24 * 400,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });
  }
  return res;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
