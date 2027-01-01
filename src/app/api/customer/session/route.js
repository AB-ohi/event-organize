import { NextResponse } from "next/server";
import { clearCustomerCookie, forwardCustomerRequest, rejectCrossOriginWrite, setCustomerCookie, WISH_API_URL } from "@/lib/customer-server";

export const dynamic = "force-dynamic";

export async function POST(request) {
  const rejected = rejectCrossOriginWrite(request);
  if (rejected) return rejected;
  let credentials;
  try { credentials = await request.json(); } catch {
    return NextResponse.json({ error: { message: "Enter your email and password." } }, { status: 400 });
  }
  try {
    const apiResponse = await fetch(`${WISH_API_URL}/api/customer-accounts/login`, {
      method: "POST", cache: "no-store", headers: { "Content-Type": "application/json" }, body: JSON.stringify(credentials),
    });
    const data = await apiResponse.json().catch(() => ({}));
    if (!apiResponse.ok) return NextResponse.json(data, { status: apiResponse.status });
    const response = NextResponse.json({ customer: data.customer }, { headers: { "Cache-Control": "no-store" } });
    return setCustomerCookie(response, data.accessToken);
  } catch {
    return NextResponse.json({ error: { message: "Could not connect to the Wish API." } }, { status: 502 });
  }
}

export async function GET(request) {
  return forwardCustomerRequest(request, "/api/customer-accounts/me");
}

export async function DELETE(request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return NextResponse.json({ error: { message: "This request origin is not allowed." } }, { status: 403 });
  return clearCustomerCookie(NextResponse.json({ ok: true }));
}
