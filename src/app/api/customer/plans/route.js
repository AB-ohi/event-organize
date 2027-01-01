import { forwardCustomerRequest } from "@/lib/customer-server";

export const dynamic = "force-dynamic";

export async function GET(request) {
  return forwardCustomerRequest(request, "/api/customer-accounts/me/plans");
}
