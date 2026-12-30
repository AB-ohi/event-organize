import { NextResponse } from "next/server";
import { forwardWishRequest } from "@/lib/admin-server";

export const dynamic = "force-dynamic";

export async function PATCH(request, { params }) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: { code: "INVALID_INPUT", message: "Choose a valid request status." } }, { status: 400 });
  }
  const { id } = await params;
  return forwardWishRequest(request, `/api/plan-requests/${encodeURIComponent(id)}/status`, { method: "PATCH", body, write: true });
}
