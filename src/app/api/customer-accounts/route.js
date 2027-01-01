import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
const WISH_API_URL = (process.env.WISH_API_URL || "http://localhost:4000").replace(/\/$/, "");

export async function POST(request) {
  if (request.headers.get("origin") !== new URL(request.url).origin) {
    return NextResponse.json({ error: { message: "This request origin is not allowed." } }, { status: 403 });
  }
  let body;
  try { body = await request.json(); } catch {
    return NextResponse.json({ error: { message: "Enter your account details and try again." } }, { status: 400 });
  }
  try {
    const response = await fetch(`${WISH_API_URL}/api/customer-accounts`, {
      method: "POST", cache: "no-store", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
    });
    const data = await response.json().catch(() => ({}));
    return NextResponse.json(data, { status: response.status, headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: { message: "Account service is unavailable. Please try again." } }, { status: 502 });
  }
}
