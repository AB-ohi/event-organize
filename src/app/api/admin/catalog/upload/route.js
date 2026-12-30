import { NextResponse } from "next/server";
import { ADMIN_COOKIE, rejectCrossOriginWrite, WISH_API_URL } from "@/lib/admin-server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

export async function POST(request) {
  const rejected = rejectCrossOriginWrite(request);
  if (rejected) return rejected;
  const token = request.cookies.get(ADMIN_COOKIE)?.value;
  if (!token) return NextResponse.json({ error: { code: "AUTH_REQUIRED", message: "Sign in to continue." } }, { status: 401 });

  let form;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: { code: "INVALID_INPUT", message: "Choose an image to upload." } }, { status: 400 });
  }
  const image = form.get("image");
  if (!image || typeof image.arrayBuffer !== "function") {
    return NextResponse.json({ error: { code: "IMAGE_REQUIRED", message: "Choose an image to upload." } }, { status: 400 });
  }
  if (!ALLOWED_TYPES.has(image.type) || image.size < 1 || image.size > MAX_IMAGE_BYTES) {
    return NextResponse.json({ error: { code: "INVALID_IMAGE", message: "Use a JPG, PNG or WebP image up to 5 MB." } }, { status: 400 });
  }

  try {
    const response = await fetch(`${WISH_API_URL}/api/admin/catalog/upload`, {
      method: "POST",
      cache: "no-store",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": image.type },
      body: new Uint8Array(await image.arrayBuffer()),
    });
    const data = await response.json().catch(() => ({ error: { message: "Wish API returned an unreadable response." } }));
    if (!response.ok) return NextResponse.json(data, { status: response.status });
    const filename = data.imageUrl?.split("/").pop();
    return NextResponse.json({ ...data, imageUrl: filename ? `/api/admin/catalog/uploads/${encodeURIComponent(filename)}` : data.imageUrl }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: { code: "API_UNAVAILABLE", message: "Could not connect to the Wish API." } }, { status: 502 });
  }
}
