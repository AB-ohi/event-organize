import { NextResponse } from "next/server";
import { clearAdminCookie, forwardWishRequest, setAdminCookie, WISH_API_URL } from "@/lib/admin-server";

export const dynamic = "force-dynamic";

export async function POST(request) {
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin) {
    return NextResponse.json({ error: { code: "ORIGIN_REJECTED", message: "This request origin is not allowed." } }, { status: 403 });
  }
  let credentials;
  try {
    credentials = await request.json();
  } catch {
    return NextResponse.json({ error: { code: "INVALID_INPUT", message: "Enter your email and password." } }, { status: 400 });
  }
  try {
    const apiResponse = await fetch(`${WISH_API_URL}/api/auth/login`, {
      method: "POST",
      cache: "no-store",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });
    const data = await apiResponse.json().catch(() => ({ error: { message: "Wish API returned an unreadable response." } }));
    if (!apiResponse.ok) return NextResponse.json(data, { status: apiResponse.status });
    const response = NextResponse.json({ admin: data.admin }, { headers: { "Cache-Control": "no-store" } });
    return setAdminCookie(response, data.accessToken);
  } catch {
    return NextResponse.json({ error: { code: "API_UNAVAILABLE", message: "Could not connect to the Wish API." } }, { status: 502 });
  }
}

export async function GET(request) {
  const response = await forwardWishRequest(request, "/api/auth/me");
  if (response.status === 401) clearAdminCookie(response);
  return response;
}

export async function DELETE(request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) {
    return NextResponse.json({ error: { code: "ORIGIN_REJECTED", message: "This request origin is not allowed." } }, { status: 403 });
  }
  return clearAdminCookie(NextResponse.json({ ok: true }));
}
