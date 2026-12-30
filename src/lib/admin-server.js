import { NextResponse } from "next/server";

const ADMIN_COOKIE = "wish_admin_session";
const WISH_API_URL = (process.env.WISH_API_URL || "http://localhost:4000").replace(/\/$/, "");

export function rejectCrossOriginWrite(request) {
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin) {
    return NextResponse.json({ error: { code: "ORIGIN_REJECTED", message: "This request origin is not allowed." } }, { status: 403 });
  }
  return null;
}

export async function forwardWishRequest(request, path, { method = "GET", body, write = false } = {}) {
  if (write) {
    const rejected = rejectCrossOriginWrite(request);
    if (rejected) return rejected;
  }

  const token = request.cookies.get(ADMIN_COOKIE)?.value;
  if (!token) return NextResponse.json({ error: { code: "AUTH_REQUIRED", message: "Sign in to continue." } }, { status: 401 });

  try {
    const response = await fetch(`${WISH_API_URL}${path}`, {
      method,
      cache: "no-store",
      headers: {
        Authorization: `Bearer ${token}`,
        ...(body === undefined ? {} : { "Content-Type": "application/json" }),
      },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
    const data = await response.json().catch(() => ({ error: { code: "API_ERROR", message: "Wish API returned an unreadable response." } }));
    if (path.startsWith("/api/admin/catalog")) {
      const publicImageUrl = (item) => item?.imageUrl?.startsWith("/uploads/") ? { ...item, imageUrl: `/api/admin/catalog/uploads/${encodeURIComponent(item.imageUrl.split("/").pop())}` } : item;
      if (Array.isArray(data.items)) data.items = data.items.map(publicImageUrl);
      if (data.item) data.item = publicImageUrl(data.item);
    }
    const result = NextResponse.json(data, { status: response.status, headers: { "Cache-Control": "no-store" } });
    if (response.status === 401) result.cookies.delete(ADMIN_COOKIE);
    return result;
  } catch {
    return NextResponse.json({ error: { code: "API_UNAVAILABLE", message: "Could not connect to the Wish API." } }, { status: 502 });
  }
}

export function setAdminCookie(response, token) {
  response.cookies.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 15 * 60,
  });
  return response;
}

export function clearAdminCookie(response) {
  response.cookies.set(ADMIN_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}

export { ADMIN_COOKIE, WISH_API_URL };
