import { NextResponse } from "next/server";

export const CUSTOMER_COOKIE = "wish_customer_session";
export const WISH_API_URL = (process.env.WISH_API_URL || "http://localhost:4000").replace(/\/$/, "");

export function rejectCrossOriginWrite(request) {
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin) {
    return NextResponse.json({ error: { code: "ORIGIN_REJECTED", message: "This request origin is not allowed." } }, { status: 403 });
  }
  return null;
}

export function setCustomerCookie(response, token) {
  response.cookies.set(CUSTOMER_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return response;
}

export function clearCustomerCookie(response) {
  response.cookies.set(CUSTOMER_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}

export async function forwardCustomerRequest(request, path, { method = "GET", body, write = false } = {}) {
  if (write) {
    const rejected = rejectCrossOriginWrite(request);
    if (rejected) return rejected;
  }
  const token = request.cookies.get(CUSTOMER_COOKIE)?.value;
  if (!token) return NextResponse.json({ error: { code: "AUTH_REQUIRED", message: "Sign in to view your account." } }, { status: 401 });
  try {
    const response = await fetch(`${WISH_API_URL}${path}`, {
      method,
      cache: "no-store",
      headers: { Authorization: `Bearer ${token}`, ...(body === undefined ? {} : { "Content-Type": "application/json" }) },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
    const data = await response.json().catch(() => ({ error: { message: "Wish API returned an unreadable response." } }));
    const result = NextResponse.json(data, { status: response.status, headers: { "Cache-Control": "no-store" } });
    if (response.status === 401) clearCustomerCookie(result);
    return result;
  } catch {
    return NextResponse.json({ error: { code: "API_UNAVAILABLE", message: "Could not connect to the Wish API." } }, { status: 502 });
  }
}
