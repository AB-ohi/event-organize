import { NextResponse } from "next/server";
import { forwardWishRequest } from "@/lib/admin-server";

export const dynamic = "force-dynamic";

export async function PATCH(request, { params }) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: { code: "INVALID_INPUT", message: "Choose a valid customer account state." } }, { status: 400 });
  }
  const { id } = await params;
  return forwardWishRequest(request, `/api/admin/customers/${encodeURIComponent(id)}`, { method: "PATCH", body, write: true });
}
