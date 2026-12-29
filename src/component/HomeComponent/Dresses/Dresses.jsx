"use client";

import { useState } from "react";
import { dressCategories, dresses } from "@/data/dresses";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Dresses() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const selected = dressCategories.find((category) => category.id === selectedCategory);
  const filteredDresses = dresses.filter((dress) => dress.category === selectedCategory);

  return (
    <section className="overflow-hidden bg-white px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="animate-enter mx-auto mb-10 max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-[#a95f65]">Our Collection</span>
          <h2 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">Find Your Perfect Outfit</h2>
          <p className="mt-3 text-gray-500">Choose a collection to explore outfits for your celebration.</p>
        </div>

        {!selected ? (
          <div className="mx-auto grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2">
            {dressCategories.map((category) => (
              <button key={category.id} type="button" onClick={() => setSelectedCategory(category.id)} className="group relative h-72 overflow-hidden rounded-2xl shadow-md transition duration-200 hover:-translate-y-1 hover:shadow-xl sm:h-80">
                <Image src={category.img} alt={category.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.04]" />
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-left"><p className="text-xs font-medium uppercase tracking-wider text-[#ffcfda]">{category.subtitle}</p><h3 className="mt-1 text-2xl font-bold text-white">{category.title}</h3><span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-white">Explore <ArrowUpRight size={16} /></span></div>
              </button>
            ))}
          </div>
        ) : (
          <div>
            <button type="button" onClick={() => setSelectedCategory(null)} className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#a95f65] transition-colors hover:text-[#874950]"><ArrowLeft size={16} /> Back to collections</button>
            <h3 className="my-3 text-2xl font-bold text-[#342725]">{selected.title}</h3>
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
              {filteredDresses.map((dress) => (
                <button key={dress.id} type="button" onClick={() => router.push(`/dresses/${dress.slug}`)} className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#eee5df] bg-white text-left shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#bd7779] hover:shadow-lg hover:shadow-[#ead9cd]/50">
                  <div className="relative aspect-3/4 w-full overflow-hidden bg-[#f5e9e3]">{dress.img && <Image src={dress.img} alt={dress.name} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.04]" />}</div>
                  <div className="flex flex-1 flex-col gap-1 p-4"><div className="flex items-center justify-between gap-2"><h4 className="text-sm font-semibold text-gray-900 transition-colors group-hover:text-[#a95f65]">{dress.name}</h4><ArrowUpRight size={15} className="shrink-0 text-gray-300 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#a95f65]" /></div><p className="text-xs text-gray-500">{dress.colors.join(" · ")}</p><p className="mt-1 text-sm font-semibold text-[#a95f65]">{dress.price}</p></div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
