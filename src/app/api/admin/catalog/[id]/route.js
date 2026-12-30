import { forwardWishRequest } from "@/lib/admin-server";

export const dynamic = "force-dynamic";

export async function PATCH(request, { params }) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: { code: "INVALID_INPUT", message: "Enter the catalog item changes." } }, { status: 400 });
  }
  const { id } = await params;
  return forwardWishRequest(request, `/api/admin/catalog/${encodeURIComponent(id)}`, { method: "PATCH", body, write: true });
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  return forwardWishRequest(request, `/api/admin/catalog/${encodeURIComponent(id)}`, { method: "DELETE", write: true });
}
