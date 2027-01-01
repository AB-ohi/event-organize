"use client";

import { useEffect, useState } from "react";
import { MapPin, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Skeleton } from "@/component/shared/LoadingSkeleton";
import { useLocale } from "@/component/shared/locale-context";

export default function Venue() {
  const router = useRouter();
  const { t } = useLocale();
  const [venues, setVenues] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/catalog?type=venue", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then((data) => { if (active) setVenues(data.items || []); })
      .catch(() => { if (active) setVenues([]); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  return (
    <section className="overflow-hidden bg-white px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="animate-enter mx-auto mb-12 max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-[#a95f65]">{t("Our Venues")}</span>
          <h2 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">{t("Find the Perfect Place for Your Big Day")}</h2>
          <p className="mt-3 text-gray-500">{t("Explore handpicked indoor and outdoor venues for your guest list.")}</p>
        </div>
        {loading ? <div aria-busy="true" className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">{[0, 1, 2].map((item) => <div key={item} className="overflow-hidden rounded-2xl border border-[#eee5df] bg-white p-3"><Skeleton className="h-48 rounded-xl" /><Skeleton className="mt-4 h-4 w-2/3" /><Skeleton className="mt-3 h-3 w-1/2" /><Skeleton className="mt-3 h-12 w-full" /></div>)}</div> : <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {venues.map((venue) => (
            <button key={venue._id} type="button" onClick={() => router.push(`/venue/${venue.slug}`)} className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#eee5df] bg-white text-left shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#bd7779] hover:shadow-lg hover:shadow-[#ead9cd]/50 active:scale-[.99]">
              <div className="relative h-48 w-full overflow-hidden bg-[#f5e9e3]">
                <Image unoptimized src={venue.imageUrl} alt={venue.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.04]" />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-[#a95f65] backdrop-blur">{venue.details?.venueType}</span>
              </div>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <div className="flex items-center justify-between gap-3"><h3 className="text-base font-semibold text-[#342725] transition-colors group-hover:text-[#a95f65]">{venue.name}</h3><ArrowUpRight size={18} className="shrink-0 text-gray-300 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#a95f65]" /></div>
                <p className="flex items-center gap-1.5 text-xs text-[#94877f]"><MapPin size={13} />{venue.details?.location}</p>
                <p className="mt-1 text-sm leading-relaxed text-gray-500">{venue.description}</p>
              </div>
            </button>
          ))}
        </div>}
      </div>
    </section>
  );
}
