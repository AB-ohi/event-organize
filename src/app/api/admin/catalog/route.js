import { forwardWishRequest } from "@/lib/admin-server";

export const dynamic = "force-dynamic";

export async function GET(request) {
  return forwardWishRequest(request, "/api/admin/catalog");
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: { code: "INVALID_INPUT", message: "Enter the catalog item details." } }, { status: 400 });
  }
  return forwardWishRequest(request, "/api/admin/catalog", { method: "POST", body, write: true });
}
