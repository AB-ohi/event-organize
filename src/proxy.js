import { NextResponse } from "next/server";

const ADMIN_COOKIE = "wish_admin_session";

export function proxy(request) {
  const { pathname } = request.nextUrl;
  const hasSessionCookie = Boolean(request.cookies.get(ADMIN_COOKIE)?.value);

  if (pathname === "/admin/login") {
    return hasSessionCookie ? NextResponse.redirect(new URL("/admin", request.url)) : NextResponse.next();
  }
  if (!hasSessionCookie) return NextResponse.redirect(new URL("/admin/login", request.url));
  return NextResponse.next();
}

export const config = { matcher: ["/admin/:path*"] };
