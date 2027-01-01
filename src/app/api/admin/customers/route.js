import { NextResponse } from "next/server";
import { forwardWishRequest } from "@/lib/admin-server";

export const dynamic = "force-dynamic";

export async function GET(request) {
  const url = new URL(request.url);
  const query = url.searchParams.toString();
  return forwardWishRequest(request, `/api/admin/customers${query ? `?${query}` : ""}`);
}
