import Image from "next/image";
import Link from "next/link";
import { MapPin, Users, Check, ArrowLeft, ArrowRight } from "lucide-react";
import { getCatalogItem } from "@/lib/catalog-server";

export default async function VenuePage({ params }) {
  const { slug } = await params;
  const record = await getCatalogItem("venue", slug);
  const venue = record ? {
    ...record,
    img: record.imageUrl,
    type: record.details?.venueType,
    location: record.details?.location,
    capacity: record.details?.capacity,
    price: record.details?.price,
    amenities: record.details?.amenities || [],
    desc: record.description,
  } : null;

  if (!venue) return <main className="mx-auto max-w-4xl px-4 py-32 text-center text-gray-500">We couldn’t find that venue. <Link className="text-[#a95f65] underline" href="/#venue">Browse venues</Link></main>;

  return (
    <main className="mx-auto max-w-5xl px-4 pt-4 pb-16 sm:px-6">
      <Link href="/#venue" className="group mb-8 inline-flex items-center gap-2 rounded-full bg-[#a95f65] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#914e55]"><ArrowLeft size={15} className="transition-transform group-hover:-translate-x-0.5" /> Back to venues</Link>
      <div className="animate-enter relative h-72 overflow-hidden rounded-2xl bg-[#f5e9e3] sm:h-96"><Image unoptimized src={venue.img} alt={venue.name} fill priority sizes="(max-width: 768px) 100vw, 80vw" className="object-cover" /><span className="absolute left-4 top-4 rounded-full bg-white/90 px-4 py-1.5 text-xs font-semibold text-[#a95f65]">{venue.type}</span></div>
      <div className="mt-8">
        <h1 className="font-serif text-3xl text-[#342725] sm:text-4xl">{venue.name}</h1>
        <div className="mt-4 flex flex-wrap gap-6 text-sm text-gray-600"><span className="flex items-center gap-2"><MapPin size={16} className="text-[#a95f65]" />{venue.location}</span><span className="flex items-center gap-2"><Users size={16} className="text-[#a95f65]" />{venue.capacity}</span></div>
        <p className="mt-5 max-w-2xl leading-7 text-gray-600">{venue.desc}</p>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        <section className="rounded-2xl border border-[#eee5df] bg-white p-6 sm:col-span-2"><h2 className="font-semibold text-gray-900">Amenities</h2><ul className="mt-4 grid gap-3 sm:grid-cols-2">{venue.amenities.map((item) => <li key={item} className="flex items-center gap-2 text-sm text-gray-600"><Check size={16} className="text-[#a95f65]" />{item}</li>)}</ul></section>
        <section className="rounded-2xl border border-[#eee5df] bg-[#fffaf8] p-6"><p className="text-xs uppercase tracking-wide text-gray-500">Starting from</p><p className="mt-1 text-2xl font-bold text-[#a95f65]">{venue.price}</p><Link href={`/explore-plan?budget=800000&guests=250&selected=venue-${venue.slug}`} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#a95f65] py-3 text-sm font-semibold text-white transition hover:bg-[#914e55]">Add to my plan <ArrowRight size={15} /></Link></section>
      </div>
    </main>
  );
}
