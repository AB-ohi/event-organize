"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, CircleCheck, Clock3, Calendar, MapPin, Sparkles, Camera, Utensils, Palette, Music, CakeSlice, Flower2, Mail, Car, Hotel, Shirt } from "lucide-react";
import { Skeleton } from "@/component/shared/LoadingSkeleton";
import { useLocale } from "@/component/shared/locale-context";

const serviceIcons = { planning: Calendar, "venue-booking": MapPin, makeup: Sparkles, photography: Camera, catering: Utensils, decoration: Palette, entertainment: Music, cakes: CakeSlice, mehendi: Flower2, invitations: Mail, transport: Car, accommodation: Hotel, attire: Shirt };
const packageIdsByService = {
  "wedding-cakes-sweets": ["classic", "signature"],
  "mehendi-artist": ["bridal", "party"],
  "digital-invitations-rsvp": ["invite", "rsvp"],
  "guest-transport": ["shuttle", "coordinated"],
  "guest-accommodation": ["room-plan", "room-coordination"],
  "guest-stay-accommodation": ["room-plan", "room-coordination"],
  "attire-jewelry-rental": ["single-look", "couple-look"],
};

const packagePlanIds = {
  "wedding-planning": { basic: "planning-basic", standard: "planning-standard", premium: "planning-premium" },
  "venue-booking": { basic: "venue-basic-package", standard: "venue-standard-package", premium: "venue-premium-package" },
  "bridal-makeup": { basic: "beauty-basic-package", standard: "beauty-standard-package", premium: "beauty-premium-package" },
  "photography-video": { basic: "photo-basic-package", standard: "photo-standard-package", premium: "photo-premium-package" },
  catering: { basic: "food-basic-package", standard: "food-standard-package", premium: "food-premium-package" },
  "decoration-design": { basic: "decor-basic-package", standard: "decor-standard-package", premium: "decor-premium-package" },
  entertainment: { basic: "entertainment-basic-package", standard: "entertainment-standard-package", premium: "entertainment-premium-package" },
  "wedding-cakes-sweets": { classic: "wedding-cake", signature: "wedding-dessert-table" },
  "mehendi-artist": { bridal: "mehendi-bridal", party: "mehendi-party" },
  "digital-invitations-rsvp": { invite: "invite-basic", rsvp: "invite-rsvp" },
  "guest-transport": { shuttle: "transport", coordinated: "transport-coordinated" },
  "guest-accommodation": { "room-plan": "stay-room-plan", "room-coordination": "stay-coordination" },
  "guest-stay-accommodation": { "room-plan": "stay-room-plan", "room-coordination": "stay-coordination" },
  "attire-jewelry-rental": { "single-look": "attire-rental", "couple-look": "attire-couple" },
};

export default function ServiceDetail({ slug }) {
  const { t } = useLocale();
  const [catalogState, setCatalogState] = useState({ slug: null, service: null, loaded: false });
  const loading = catalogState.slug !== slug || !catalogState.loaded;
  const service = loading ? null : catalogState.service;
  const [selectedPackageId, setSelectedPackageId] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/catalog?type=service", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then((data) => {
        if (!active) return;
        const item = data.items?.find((candidate) => candidate.slug === slug);
        const nextService = item ? {
          ...item,
          longDesc: item.details?.longDescription || item.description,
          img: item.imageUrl,
          icon: serviceIcons[item.details?.serviceType] || Sparkles,
          packages: (item.details?.packages || []).map((pkg, index) => ({
            ...pkg,
            id: packageIdsByService[item.slug]?.[index] || ["basic", "standard", "premium"][index] || `package-${index + 1}`,
          })),
        } : null;
        setCatalogState({ slug, service: nextService, loaded: true });
      })
      .catch(() => { if (active) setCatalogState({ slug, service: null, loaded: true }); });
    return () => { active = false; };
  }, [slug]);

  const selectedPackage = service?.packages.find((item) => item.id === selectedPackageId);
  const planItemId = selectedPackage?.planItemId ?? packagePlanIds[slug]?.[selectedPackageId];
  const planHref = planItemId
    ? `/explore-plan?${new URLSearchParams({ budget: "800000", guests: "250", selected: planItemId }).toString()}`
    : "/explore-plan?budget=800000&guests=250";

  if (loading) return <main aria-busy="true" className="mx-auto max-w-6xl px-4 pb-20 pt-12 sm:px-7"><Skeleton className="h-9 w-32 rounded-full" /><div className="mt-10 grid gap-8 lg:grid-cols-2"><div><Skeleton className="h-8 w-40" /><Skeleton className="mt-5 h-12 w-full" /><Skeleton className="mt-3 h-4 w-5/6" /><Skeleton className="mt-2 h-4 w-2/3" /></div><Skeleton className="h-[320px] rounded-[1.6rem] sm:h-[430px]" /></div><Skeleton className="mt-14 h-8 w-64" /><div className="mt-5 grid gap-4 md:grid-cols-3">{[0, 1, 2].map((item) => <Skeleton key={item} className="h-56 rounded-2xl" />)}</div></main>;

  if (!service) {
    return <main className="min-h-[65vh] bg-[#fbf8f5] px-5 pb-20 pt-32 text-center"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#a95f65]">{t("Service not found")}</p><h1 className="mt-3 font-serif text-4xl text-[#342725]">{t("Let’s find another way to help.")}</h1><Link href="/#services" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#a95f65] px-5 py-3 text-sm font-semibold text-white"><ArrowLeft size={16} /> {t("Browse services")}</Link></main>;
  }

  const Icon = service.icon;

  return (
    <main className="min-h-screen bg-[#fbf8f5] px-4 pb-20 pt-4 sm:px-7 sm:pt-5 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <Link href="/#services" className="group mb-8 inline-flex items-center gap-2 rounded-full bg-[#a95f65] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#914e55]"><ArrowLeft size={16} /> {t("All services")}</Link>
        <div className="mt-6 grid items-center gap-8 lg:grid-cols-[.95fr_1.05fr] lg:gap-12">
          <div className="animate-enter">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#eadbd4] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[.16em] text-[#a95f65]"><Icon size={15} /> {t("Wish wedding services")}</div>
            <h1 className="mt-5 font-serif text-4xl leading-tight tracking-[-.035em] text-[#342725] sm:text-5xl">{service.name}</h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-[#766b66]">{service.longDesc}</p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#7c706a]"><span className="inline-flex items-center gap-2"><CircleCheck size={15} className="text-[#a95f65]" /> {t("Packages to fit your day")}</span><span className="inline-flex items-center gap-2"><Clock3 size={15} className="text-[#a95f65]" /> {t("Availability confirmed with provider")}</span></div>
            <a href="#packages" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#a95f65] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#914e55]">{t("Explore packages")} <ArrowRight size={16} /></a>
          </div>
          <div className="relative h-[320px] overflow-hidden rounded-[1.6rem] bg-[#ead9cd] shadow-xl sm:h-[430px]">
            <Image unoptimized src={service.img} alt={service.name} fill priority sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#261a19]/45 via-transparent to-transparent" />
            <p className="absolute bottom-6 left-6 right-6 font-serif text-2xl italic text-white sm:bottom-8 sm:left-8">A lovely detail in your story.</p>
          </div>
        </div>

        <section id="packages" className="scroll-mt-24 mt-16 sm:mt-20">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-[#a95f65]">{t("Choose what suits you")}</p><h2 className="mt-2 font-serif text-3xl text-[#342725] sm:text-4xl">{t("Packages for your celebration")}</h2></div><p className="max-w-md text-sm leading-6 text-[#8a7d77]">{t("Pick a package to see what is included. You can add it to your wedding plan and keep comparing your costs.")}</p></div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{service.packages.map((pkg, index) => {
            const chosen = selectedPackageId === pkg.id;
            return <button key={pkg.id} type="button" onClick={() => setSelectedPackageId(pkg.id)} className={`flex h-full flex-col rounded-2xl border p-5 text-left transition duration-200 hover:-translate-y-0.5 sm:p-6 ${chosen ? "border-[#bd7779] bg-[#fffaf8] shadow-lg shadow-[#ead9cd]/40" : "border-[#eee5df] bg-white hover:border-[#ddc9c2] hover:shadow-md"}`}>
              <div className="flex w-full items-start justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-[#a95f65]">Package {index + 1}</p><h3 className="mt-2 text-xl font-semibold text-[#342725]">{pkg.name}</h3></div><span className={`mt-1 flex h-6 w-6 items-center justify-center rounded-full border ${chosen ? "border-[#a95f65] bg-[#a95f65] text-white" : "border-[#d9c9c1] text-transparent"}`}><Check size={14} /></span></div>
              <p className="mt-3 font-serif text-3xl text-[#a95f65]">{pkg.price}</p>
              <ul className="mt-5 flex-1 space-y-3">{pkg.features.map((feature) => <li key={feature} className="flex items-start gap-2.5 text-sm leading-5 text-[#70645e]"><Check size={16} className="mt-0.5 shrink-0 text-[#a95f65]" />{feature}</li>)}</ul>
              {chosen && <p className="mt-5 rounded-xl bg-[#f5e8e5] px-3 py-2 text-xs font-semibold text-[#92565c]">Selected for your plan</p>}
            </button>;
          })}</div>

          <div className="mt-7 rounded-2xl border border-[#eee5df] bg-white p-5 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-6"><div><h3 className="font-serif text-xl text-[#342725]">Add this service to your wedding plan</h3><p className="mt-1 text-sm text-[#8a7d77]">{selectedPackage ? `${selectedPackage.name} is selected. Your plan will open with this item included.` : "Choose a package above to add it to your plan."}</p></div><Link aria-disabled={!selectedPackage} href={planHref} onClick={(event) => { if (!selectedPackage) event.preventDefault(); }} className={`mt-4 inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition sm:mt-0 ${selectedPackage ? "bg-[#a95f65] text-white hover:bg-[#914e55]" : "cursor-not-allowed bg-[#eee5df] text-[#9a8d86]"}`}>Add to my plan <ArrowRight size={16} /></Link></div>
          <p className="mt-4 text-center text-xs leading-5 text-[#a0928c]">Package details and amounts are estimates. Confirm the final quote and availability with the service provider.</p>
        </section>
      </div>
    </main>
  );
}
