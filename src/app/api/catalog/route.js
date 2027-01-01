import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const WISH_API_URL = (process.env.WISH_API_URL || "http://localhost:4000").replace(/\/$/, "");

export async function GET(request) {
  const type = request.nextUrl.searchParams.get("type");
  const query = ["venue", "dress", "service"].includes(type) ? `?type=${encodeURIComponent(type)}` : "";
  try {
    const response = await fetch(`${WISH_API_URL}/api/catalog${query}`, { cache: "no-store" });
    const data = await response.json().catch(() => ({}));
    return NextResponse.json(data, { status: response.status, headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: { code: "API_UNAVAILABLE", message: "Could not load the catalog." } }, { status: 502 });
  }
}
