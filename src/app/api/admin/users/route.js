import { NextResponse } from "next/server";
import { forwardWishRequest } from "@/lib/admin-server";

export const dynamic = "force-dynamic";

export async function GET(request) {
  return forwardWishRequest(request, "/api/admin/users");
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: { code: "INVALID_INPUT", message: "Enter the team account details." } }, { status: 400 });
  }
  return forwardWishRequest(request, "/api/admin/users", { method: "POST", body, write: true });
}
