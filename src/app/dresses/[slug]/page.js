import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Palette, Shirt, Sparkles } from "lucide-react";
import { getCatalogItem } from "@/lib/catalog-server";

export default async function DressPage({ params }) {
  const { slug } = await params;
  const record = await getCatalogItem("dress", slug);
  const dress = record ? {
    ...record,
    img: record.imageUrl,
    category: record.details?.collection,
    colors: record.details?.colors || [],
    priceAmount: record.details?.priceAmount || 0,
    pricePeriod: record.details?.pricePeriod || "day",
    fabric: record.details?.fabric || "",
    desc: record.description,
    price: `৳${(record.details?.priceAmount || 0).toLocaleString("en-BD")} / ${record.details?.pricePeriod || "day"}`,
  } : null;

  if (!dress) return <main className="mx-auto max-w-4xl px-4 py-32 text-center text-gray-500">We couldn’t find that outfit. <Link className="text-[#a95f65] underline" href="/#dresses">Browse the collection</Link></main>;

  return (
    <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <Link href="/#dresses" className="group mb-8 inline-flex items-center gap-2 rounded-full bg-[#a95f65] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#914e55]"><ArrowLeft size={15} className="transition-transform group-hover:-translate-x-0.5" /> Back to collection</Link>
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="animate-enter relative aspect-3/4 w-full overflow-hidden rounded-2xl bg-[#f5e9e3]"><Image unoptimized src={dress.img} alt={dress.name} fill priority sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" /><span className="absolute left-4 top-4 rounded-full bg-white/90 px-4 py-1.5 text-xs font-semibold text-[#a95f65]">{dress.category === "female" ? "Bride" : "Groom"}</span></div>
        <div className="flex flex-col">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#eadbd4] bg-white px-3.5 py-2 text-[10px] font-bold uppercase tracking-[.17em] text-[#a95f65]"><Sparkles size={13} /> Wish Signature Collection</span>
          <h1 className="mt-5 font-serif text-3xl text-[#342725] sm:text-4xl">{dress.name}</h1>
          <p className="mt-4 leading-7 text-gray-600">{dress.desc}</p>
          <div className="mt-6 flex items-center gap-3 rounded-xl border border-[#eee5df] bg-white p-4"><Shirt size={20} className="text-[#a95f65]" /><div><p className="text-xs uppercase tracking-wide text-gray-500">Fabric</p><p className="text-sm font-medium text-gray-800">{dress.fabric}</p></div></div>
          <div className="mt-4 rounded-xl border border-[#eee5df] bg-white p-4"><div className="flex items-center gap-3"><Palette size={20} className="text-[#a95f65]" /><p className="text-xs uppercase tracking-wide text-gray-500">Available colors</p></div><div className="mt-3 flex flex-wrap gap-2">{dress.colors.map((color) => <span key={color} className="rounded-full border border-[#eee5df] bg-[#fbf8f5] px-4 py-1.5 text-sm text-gray-700">{color}</span>)}</div></div>
          <div className="mt-8 rounded-2xl bg-[#fffaf8] p-6"><div className="flex flex-wrap items-center justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-wide text-[#897a73]">One-day rental estimate</p><p className="mt-1 text-xl font-bold text-[#a95f65]">{dress.price}</p></div><Link href={`/explore-plan?${new URLSearchParams({ budget: "800000", guests: "250", selected: `dress-${dress.slug}` }).toString()}`} className="inline-flex items-center gap-2 rounded-full bg-[#a95f65] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#914e55]">Add to my plan <ArrowRight size={16} /></Link></div><p className="mt-3 text-xs leading-5 text-[#938780]">Add this signature piece to your outfit plan. Rental availability and final checkout can be connected later.</p></div>
        </div>
      </div>
    </main>
  );
}
