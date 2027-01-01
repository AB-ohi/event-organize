"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Calendar, MapPin, Sparkles, Camera, Utensils, Palette, Music, CakeSlice, Flower2, Mail, Car, Hotel, Shirt } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Skeleton } from "@/component/shared/LoadingSkeleton";
import { useLocale } from "@/Component/shared/locale-context";

const serviceIcons = { planning: Calendar, "venue-booking": MapPin, makeup: Sparkles, photography: Camera, catering: Utensils, decoration: Palette, entertainment: Music, cakes: CakeSlice, mehendi: Flower2, invitations: Mail, transport: Car, accommodation: Hotel, attire: Shirt };

export default function Services() {
  const router = useRouter();
  const { t } = useLocale();
  const [showAll, setShowAll] = useState(false);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/catalog?type=service", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then((data) => { if (active) setServices(data.items || []); })
      .catch(() => { if (active) setServices([]); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const visibleServices = showAll ? services : services.slice(0, 8);

  return (
    <section className="overflow-hidden bg-[#fbf8f5] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="animate-enter mx-auto mb-12 max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-[#a95f65]">{t("Our Services")}</span>
          <h2 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">{t("Everything You Need, All in One Place")}</h2>
          <p className="mt-3 text-gray-500">{t("Choose a service below to see details and available packages.")}</p>
        </div>

        {loading ? <div aria-busy="true" className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{[0, 1, 2, 3].map((item) => <div key={item} className="rounded-2xl border border-[#eee5df] bg-white p-3"><Skeleton className="h-44 rounded-xl" /><Skeleton className="mt-4 h-4 w-3/4" /><Skeleton className="mt-3 h-10 w-full" /></div>)}</div> : <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleServices.map((service) => {
            const Icon = serviceIcons[service.details?.serviceType] || Sparkles;
            return (
              <button key={service._id} type="button" onClick={() => router.push(`/services/${service.slug}`)} className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#eee5df] bg-white text-left shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#bd7779] hover:shadow-lg hover:shadow-[#ead9cd]/50 active:scale-[.99]">
                <div className="relative h-44 w-full overflow-hidden bg-linear-to-br from-[#f5e9e3] to-[#fbf8f5]">
                  {service.imageUrl ? <Image unoptimized src={service.imageUrl} alt={service.name} fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.04]" /> : <div className="flex h-full items-center justify-center"><Icon size={40} className="text-[#a95f65] opacity-40" /></div>}
                </div>
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <div className="flex items-center justify-between gap-3"><h3 className="text-base font-semibold text-[#342725] transition-colors group-hover:text-[#a95f65]">{service.name}</h3><ArrowUpRight size={18} className="shrink-0 text-gray-300 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#a95f65]" /></div>
                  <p className="text-sm leading-relaxed text-gray-500">{service.description}</p>
                </div>
              </button>
            );
          })}
        </div>}
        {services.length > 8 && <div className="mt-9 flex justify-center"><button type="button" onClick={() => setShowAll((current) => !current)} className="rounded-full border border-[#ddc9c2] bg-white px-6 py-3 text-sm font-semibold text-[#88555a] transition hover:border-[#a95f65] hover:bg-[#fffaf8]">{showAll ? t("Show fewer services") : `${t("Explore all")} ${services.length} ${t("services")}`}</button></div>}
      </div>
    </section>
  );
}
