import { forwardPlanVerification } from "@/lib/plan-verification-server";

export const dynamic = "force-dynamic";

export async function POST(request) {
  return forwardPlanVerification(request, "/api/plan-verification/email/verify");
}
