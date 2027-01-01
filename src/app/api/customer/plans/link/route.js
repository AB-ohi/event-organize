import { NextResponse } from "next/server";
import { forwardCustomerRequest, rejectCrossOriginWrite } from "@/lib/customer-server";

export const dynamic = "force-dynamic";

export async function POST(request) {
  const rejected = rejectCrossOriginWrite(request);
  if (rejected) return rejected;
  let body;
  try { body = await request.json(); } catch {
    return NextResponse.json({ error: { message: "Enter your plan token." } }, { status: 400 });
  }
  return forwardCustomerRequest(request, "/api/customer-accounts/me/plans/link", { method: "POST", body, write: true });
}
