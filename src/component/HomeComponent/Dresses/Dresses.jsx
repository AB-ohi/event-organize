"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, ArrowLeft, Sparkles, SlidersHorizontal } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Skeleton } from "@/component/shared/LoadingSkeleton";
import { useLocale } from "@/component/shared/locale-context";

const amountFromPrice = (dress) => dress.priceAmount;
const money = (amount) => `৳${amount.toLocaleString("en-BD")}`;

const dressCategories = [
  { id: "female", title: "Bride Collection", subtitle: "For Her", img: "/home/dresses/bride-cover.png" },
  { id: "male", title: "Groom Collection", subtitle: "For Him", img: "/home/dresses/groom-cover.png" },
];

export default function Dresses() {
  const router = useRouter();
  const { t } = useLocale();
  const [dresses, setDresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedColor, setSelectedColor] = useState("All colors");
  const [maxPrice, setMaxPrice] = useState(15000);
  const selected = dressCategories.find((category) => category.id === selectedCategory);

  useEffect(() => {
    let active = true;
    fetch("/api/catalog?type=dress", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then((data) => {
        if (!active) return;
        setDresses((data.items || []).map((item) => ({
          id: item._id,
          slug: item.slug,
          name: item.name,
          desc: item.description,
          img: item.imageUrl,
          category: item.details?.collection,
          colors: item.details?.colors || [],
          fabric: item.details?.fabric || "",
          priceAmount: item.details?.priceAmount || 0,
          pricePeriod: item.details?.pricePeriod || "day",
          price: `${money(item.details?.priceAmount || 0)} / ${item.details?.pricePeriod || "day"}`,
        })));
      })
      .catch(() => { if (active) setDresses([]); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  const categoryDresses = useMemo(() => dresses.filter((dress) => dress.category === selectedCategory), [dresses, selectedCategory]);
  const colors = useMemo(() => ["All colors", ...new Set(categoryDresses.flatMap((dress) => dress.colors))], [categoryDresses]);
  const filteredDresses = categoryDresses.filter((dress) => amountFromPrice(dress) <= maxPrice && (selectedColor === "All colors" || dress.colors.includes(selectedColor)));

  const openCategory = (categoryId) => {
    setSelectedCategory(categoryId);
    setSelectedColor("All colors");
  };

  return (
    <section className="overflow-hidden bg-[#fbf8f5] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="relative mb-10 overflow-hidden rounded-[1.8rem] bg-[#382b29] px-6 py-8 text-white sm:px-10 sm:py-10 lg:px-12">
          <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-[#a95f65]/40 blur-3xl" />
          <div className="relative max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[.07] px-3.5 py-2 text-[10px] font-bold uppercase tracking-[.2em] text-[#f1c9c1]"><Sparkles size={13} /> {t("A Wish special product")}</span>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[.22em] text-white/55">{t("Wish Signature Collection")}</p>
            <h2 className="mt-2 font-serif text-4xl leading-tight tracking-[-.035em] sm:text-5xl">{t("A look that feels like")} <span className="italic text-[#e7b7b3]">{t("your story.")}</span></h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70 sm:text-base">{t("A considered edit of wedding looks for the moments you’ll remember. Explore the pieces, find your color and add a favorite to your wedding plan.")}</p>
            <div className="mt-5 flex flex-wrap gap-2 text-[10px] font-semibold uppercase tracking-[.13em] text-white/70"><span className="rounded-full bg-white/10 px-3 py-1.5">{t("Curated looks")}</span><span className="rounded-full bg-white/10 px-3 py-1.5">{t("Bride + groom")}</span><span className="rounded-full bg-white/10 px-3 py-1.5">{t("Rental estimates")}</span></div>
          </div>
        </div>

        {!selected ? (
          <div>
            <div className="mb-5 flex items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-[#a95f65]">{t("Choose your edit")}</p><h3 className="mt-1 font-serif text-2xl text-[#342725]">{t("Explore the collection")}</h3></div><span className="hidden text-xs text-[#938780] sm:block">{t("A small, handpicked selection")}</span></div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {dressCategories.map((category) => (
                <button key={category.id} type="button" onClick={() => openCategory(category.id)} className="group relative h-72 overflow-hidden rounded-[1.4rem] border border-[#eee5df] bg-[#ead9cd] text-left shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl sm:h-80">
                  <Image src={category.img} alt={category.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.04]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#231817]/80 via-[#231817]/15 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-[#382b29]/40 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[.17em] text-white backdrop-blur">Signature edit</span>
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6"><p className="text-[10px] font-semibold uppercase tracking-[.2em] text-[#f1c9c1]">{category.subtitle}</p><h4 className="mt-1 font-serif text-2xl sm:text-3xl">{category.title}</h4><span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold">Discover looks <ArrowUpRight size={16} /></span></div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div>
            <button type="button" onClick={() => setSelectedCategory(null)} className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-[#a95f65] transition-colors hover:text-[#874950]"><ArrowLeft size={16} /> Back to signature collection</button>
            <div className="mb-5 flex flex-col gap-4 rounded-2xl border border-[#eee5df] bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"><div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#a95f65]">Signature edit</p><h3 className="mt-1 font-serif text-2xl text-[#342725]">{selected.title}</h3></div><div className="flex items-center gap-2 text-xs font-semibold text-[#84766e]"><SlidersHorizontal size={15} className="text-[#a95f65]" /> Filter this edit</div></div>
            <div className="mb-6 grid gap-4 rounded-2xl border border-[#eee5df] bg-white p-4 sm:grid-cols-[1fr_auto] sm:items-end sm:p-5">
              <div><p className="text-xs font-semibold text-[#514541]">Color</p><div className="mt-2 flex gap-2 overflow-x-auto pb-1">{colors.map((color) => <button key={color} type="button" onClick={() => setSelectedColor(color)} className={`whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-semibold transition ${selectedColor === color ? "bg-[#a95f65] text-white" : "bg-[#f7f1ed] text-[#776a64] hover:bg-[#f0e4df]"}`}>{color}</button>)}</div></div>
              <label className="block min-w-48"><span className="flex items-center justify-between text-xs font-semibold text-[#514541]"><span>Max rental estimate</span><span className="text-[#a95f65]">{money(maxPrice)} / day</span></span><input aria-label="Maximum rental price per day" type="range" min="7000" max="15000" step="1000" value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))} className="mt-3 h-2 w-full cursor-pointer accent-[#a95f65]" /><span className="mt-1 flex justify-between text-[10px] text-[#9a8d86]"><span>৳7,000</span><span>৳15,000</span></span></label>
            </div>
            <div className="mb-3 flex items-center justify-between gap-3"><p className="text-xs text-[#938780]">{filteredDresses.length} signature {filteredDresses.length === 1 ? "piece" : "pieces"}</p>{(selectedColor !== "All colors" || maxPrice !== 15000) && <button type="button" onClick={() => { setSelectedColor("All colors"); setMaxPrice(15000); }} className="text-xs font-semibold text-[#a95f65] hover:underline">Clear filters</button>}</div>
            {loading ? <div aria-busy="true" className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">{[0, 1, 2, 3].map((item) => <div key={item} className="rounded-2xl border border-[#eee5df] bg-white p-2"><Skeleton className="aspect-3/4" /><Skeleton className="mt-3 h-4 w-3/4" /><Skeleton className="mt-2 h-3 w-1/2" /></div>)}</div> : filteredDresses.length ? <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {filteredDresses.map((dress) => (
                <button key={dress.id} type="button" onClick={() => router.push(`/dresses/${dress.slug}`)} className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#eee5df] bg-white text-left shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#bd7779] hover:shadow-lg hover:shadow-[#ead9cd]/50">
                  <div className="relative aspect-3/4 w-full overflow-hidden bg-[#f5e9e3]"><Image unoptimized src={dress.img} alt={dress.name} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.04]" /><span className="absolute left-2 top-2 rounded-full border border-white/60 bg-[#382b29]/55 px-2 py-1 text-[8px] font-bold uppercase tracking-[.15em] text-white backdrop-blur sm:left-3 sm:top-3 sm:px-2.5 sm:text-[9px]">Wish signature</span></div>
                  <div className="flex flex-1 flex-col gap-1 p-3 sm:p-4"><div className="flex items-start justify-between gap-2"><h4 className="text-sm font-semibold text-[#342725] transition-colors group-hover:text-[#a95f65]">{dress.name}</h4><ArrowUpRight size={15} className="mt-0.5 shrink-0 text-gray-300 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#a95f65]" /></div><p className="text-[10px] text-[#84766e] sm:text-xs">{dress.colors.join(" · ")}</p><p className="mt-1 text-xs font-bold text-[#a95f65] sm:text-sm">{dress.price}</p><span className="mt-1 text-[9px] font-semibold uppercase tracking-wide text-[#998a82]">View details · add to plan</span></div>
                </button>
              ))}
            </div> : <p className="rounded-2xl border border-dashed border-[#ddc9c2] bg-white p-8 text-center text-sm text-[#84766e]">No signature looks match those filters. Clear a filter to see more pieces.</p>}
          </div>
        )}
      </div>
    </section>
  );
}
