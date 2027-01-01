const WISH_API_URL = (process.env.WISH_API_URL || "http://localhost:4000").replace(/\/$/, "");

export async function getCatalogItem(type, slug) {
  try {
    const response = await fetch(`${WISH_API_URL}/api/catalog?type=${encodeURIComponent(type)}`, { cache: "no-store" });
    if (!response.ok) return null;
    const data = await response.json();
    return data.items?.find((item) => item.slug === slug) ?? null;
  } catch {
    return null;
  }
}
