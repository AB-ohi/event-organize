import { NextResponse } from "next/server";
import { rejectCrossOriginWrite, WISH_API_URL } from "@/lib/admin-server";

export async function forwardPlanVerification(request, path) {
  const rejected = rejectCrossOriginWrite(request);
  if (rejected) return rejected;

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        error: {
          code: "INVALID_INPUT",
          message: "Check the verification details and try again.",
        },
      },
      { status: 400 },
    );
  }

  try {
    const response = await fetch(`${WISH_API_URL}${path}`, {
      method: "POST",
      cache: "no-store",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await response
      .json()
      .catch(() => ({
        error: { message: "Wish API returned an unreadable response." },
      }));
    return NextResponse.json(data, {
      status: response.status,
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return NextResponse.json(
      {
        error: {
          code: "API_UNAVAILABLE",
          message: "Could not connect to the Wish API.",
        },
      },
      { status: 502 },
    );
  }
}
