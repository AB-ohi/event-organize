import { ADMIN_COOKIE, WISH_API_URL } from "@/lib/admin-server";

export const dynamic = "force-dynamic";

export async function GET(request, { params }) {
  const token = request.cookies.get(ADMIN_COOKIE)?.value;
  if (!token) return Response.json({ error: { code: "AUTH_REQUIRED", message: "Sign in to view catalog images." } }, { status: 401 });
  const { filename } = await params;
  if (!/^[a-f0-9-]+\.(?:jpg|png|webp)$/i.test(filename)) {
    return Response.json({ error: { code: "INVALID_IMAGE", message: "Catalog image not found." } }, { status: 404 });
  }
  try {
    const upstream = await fetch(`${WISH_API_URL}/uploads/${encodeURIComponent(filename)}`, {
      cache: "no-store",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!upstream.ok) return Response.json({ error: { code: "IMAGE_NOT_FOUND", message: "Catalog image not found." } }, { status: upstream.status });
    const contentType = upstream.headers.get("content-type") || "application/octet-stream";
    if (!new Set(["image/jpeg", "image/png", "image/webp"]).has(contentType)) {
      return Response.json({ error: { code: "INVALID_IMAGE", message: "Catalog image type is not supported." } }, { status: 415 });
    }
    return new Response(upstream.body, { headers: { "Content-Type": contentType, "Cache-Control": "private, max-age=300", "X-Content-Type-Options": "nosniff" } });
  } catch {
    return Response.json({ error: { code: "API_UNAVAILABLE", message: "Could not load this catalog image." } }, { status: 502 });
  }
}
