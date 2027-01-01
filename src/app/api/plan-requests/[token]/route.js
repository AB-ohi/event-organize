import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
const WISH_API_URL = (process.env.WISH_API_URL || "http://localhost:4000").replace(/\/$/, "");

export async function GET(_request, { params }) {
  const { token } = await params;
  try {
    const response = await fetch(`${WISH_API_URL}/api/plan-requests/token/${encodeURIComponent(token)}`, { cache: "no-store" });
    const data = await response.json().catch(() => ({}));
    return NextResponse.json(data, { status: response.status, headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: { message: "Plan lookup is unavailable. Please try again." } }, { status: 502 });
  }
}
