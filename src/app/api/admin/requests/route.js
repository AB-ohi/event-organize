import { forwardWishRequest } from "@/lib/admin-server";

export const dynamic = "force-dynamic";

export async function GET(request) {
  return forwardWishRequest(request, "/api/plan-requests");
}
