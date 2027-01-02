import { forwardWishRequest } from "@/lib/admin-server";

export const dynamic = "force-dynamic";

export async function POST(request, { params }) {
  const { id } = await params;
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: { code: "INVALID_PROGRESS", message: "Enter a work update." } }, { status: 400 });
  }
  return forwardWishRequest(request, `/api/plan-requests/${encodeURIComponent(id)}/progress`, { method: "POST", body, write: true });
}
