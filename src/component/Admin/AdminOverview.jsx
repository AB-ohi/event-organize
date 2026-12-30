"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight, BarChart3, CalendarDays, CheckCircle2, ClipboardList, Clock3, IndianRupee, Layers3, Users } from "lucide-react";
import { Skeleton } from "@/component/shared/LoadingSkeleton";

const money = (amount = 0) => new Intl.NumberFormat("en-BD", { style: "currency", currency: "BDT", maximumFractionDigits: 0 }).format(amount);
const dateLabel = (value) => value ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(new Date(`${value.slice(0, 10)}T00:00:00`)) : "Not set";
const catalogSummary = (item) => item.type === "venue"
  ? [item.details?.location, item.details?.capacity, item.details?.price].filter(Boolean).join(" · ")
  : item.type === "dress"
    ? [item.details?.fabric, item.details?.priceAmount ? `৳${item.details.priceAmount} / ${item.details.pricePeriod}` : ""].filter(Boolean).join(" · ")
    : (item.details?.packages || []).map((pack) => `${pack.name}: ${pack.price}`).join(" · ");

export default function AdminOverview() {
  const [requests, setRequests] = useState([]);
  const [teamCount, setTeamCount] = useState(null);
  const [catalogItems, setCatalogItems] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch("/api/admin/requests", { cache: "no-store" }).then(async (response) => { const data = await response.json().catch(() => ({})); if (!response.ok) throw new Error(data?.error?.message || "Could not load plan requests."); return data.requests || []; }),
      fetch("/api/admin/users", { cache: "no-store" }).then(async (response) => { if (response.status === 403) return null; const data = await response.json().catch(() => ({})); if (!response.ok) throw new Error(data?.error?.message || "Could not load team members."); return data.users?.length ?? 0; }),
      fetch("/api/admin/catalog", { cache: "no-store" }).then(async (response) => { if (response.status === 403) return null; const data = await response.json().catch(() => ({})); if (!response.ok) throw new Error(data?.error?.message || "Could not load catalog items."); return data.items || []; }),
    ]).then(([list, count, items]) => { if (active) { setRequests(list); setTeamCount(count); setCatalogItems(items); } }).catch((requestError) => { if (active) setError(requestError.message); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const newCount = requests.filter((request) => request.status === "new").length;
  const bookedCount = requests.filter((request) => request.status === "booked").length;
  const estimateTotal = requests.reduce((sum, request) => sum + (Number(request.estimatedTotal) || 0), 0);
  const cards = [
    { label: "Total requests", value: requests.length, icon: ClipboardList, note: "All submitted plans", tone: "rose" },
    { label: "Need a reply", value: newCount, icon: ArrowDownRight, note: "New enquiries", tone: "amber" },
    { label: "Booked plans", value: bookedCount, icon: CheckCircle2, note: "Confirmed bookings", tone: "green" },
    { label: "Estimated value", value: money(estimateTotal), icon: IndianRupee, note: "Across all requests", tone: "blue" },
    ...(catalogItems === null ? [] : [{ label: "Catalog items", value: catalogItems.length, icon: Layers3, note: "Venues, dresses and services", tone: "rose" }]),
  ];
  const iconTone = { rose: "bg-[#f8ece9] text-[#a95f65]", amber: "bg-[#fbf3e5] text-[#b17b2c]", green: "bg-[#eaf3e9] text-[#57815b]", blue: "bg-[#eaf1f6] text-[#587e9e]" };

  return <div className="animate-enter">
    <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.17em] text-[#a95f65]">Overview</p><h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-[38px]">Good to see you.</h1><p className="mt-2 text-sm text-[#898078]">Here’s a clear view of what’s happening across Wish.</p></div><Link href="/admin/requests" className="inline-flex items-center gap-2 rounded-full bg-[#a95f65] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#914e55]">Review requests <ArrowRight size={14} /></Link></div>
    {error && <div role="alert" className="mt-6 rounded-2xl border border-[#f1c8c5] bg-[#fff4f2] px-4 py-3 text-sm text-[#963d3d]">{error}</div>}
    <section aria-label="Workspace metrics" className="mt-7 grid gap-3 sm:grid-cols-2 2xl:grid-cols-5">{cards.map(({ label, value, icon: Icon, note, tone }) => <article key={label} className="rounded-2xl border border-[#eae7e1] bg-white p-5 shadow-[0_7px_26px_-22px_rgba(42,32,29,.35)]"><div className="flex items-start justify-between gap-2"><div><p className="text-xs font-medium text-[#898078]">{label}</p><div className="mt-3">{loading ? <Skeleton className={label === "Estimated value" ? "h-7 w-28" : "h-9 w-14"} /> : <p className={`font-serif font-semibold tracking-tight ${label === "Estimated value" ? "text-[25px]" : "text-[34px]"}`}>{value}</p>}</div></div><span className={`grid h-10 w-10 place-items-center rounded-xl ${iconTone[tone]}`}><Icon size={18} /></span></div><p className="mt-4 border-t border-[#f2efeb] pt-3 text-[11px] text-[#9b938c]">{note}</p></article>)}</section>
    <div className="mt-5 grid gap-5 xl:grid-cols-[1.55fr_.8fr]">
      <section className="overflow-hidden rounded-2xl border border-[#eae7e1] bg-white"><div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#efede8] px-5 py-4 sm:px-6"><div><h2 className="font-serif text-xl font-semibold">Recent plan requests</h2><p className="mt-1 text-xs text-[#918880]">The latest enquiries submitted by couples.</p></div><Link href="/admin/requests" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#a95f65] hover:text-[#81484d]">View all <ArrowRight size={13} /></Link></div>
        {loading ? <div className="space-y-3 p-5">{[0, 1, 2].map((item) => <div key={item} className="flex items-center justify-between gap-4 rounded-xl border border-[#f0eeea] p-3"><div className="flex-1"><Skeleton className="h-3 w-2/5" /><Skeleton className="mt-2 h-3 w-3/5" /></div><Skeleton className="h-7 w-16 rounded-full" /></div>)}</div> : requests.length === 0 ? <div className="px-5 py-12 text-center"><CalendarDays className="mx-auto text-[#bd8a85]" size={25} /><p className="mt-3 text-sm font-semibold">No requests yet</p><p className="mt-1 text-xs text-[#918880]">New plan enquiries will appear here.</p></div> : <div className="divide-y divide-[#f1efeb]">{requests.slice(0, 6).map((request) => <div key={request._id} className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 px-5 py-3.5 sm:px-6"><div className="min-w-0"><p className="truncate text-sm font-semibold">{request.customer?.name || "Unnamed couple"}</p><p className="mt-1 truncate text-[11px] text-[#928a82]">{request.customer?.email || request.customer?.phone || "No contact details"}</p></div><div className="ml-auto flex items-center gap-5"><div className="hidden text-right sm:block"><p className="text-[10px] uppercase tracking-wide text-[#a39a92]">Wedding date</p><p className="mt-1 text-xs font-medium">{dateLabel(request.weddingDate)}</p></div><span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold capitalize ${request.status === "booked" ? "bg-[#eaf3e9] text-[#52734e]" : request.status === "new" ? "bg-[#fbf1e1] text-[#9a6b20]" : "bg-[#f2efeb] text-[#726861]"}`}>{request.status || "new"}</span></div></div>)}</div>}
      </section>
      <section className="rounded-2xl border border-[#eae7e1] bg-white p-5 sm:p-6"><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#f8ece9] text-[#a95f65]"><BarChart3 size={18} /></span><div><h2 className="font-serif text-xl font-semibold">Workspace pulse</h2><p className="mt-1 text-xs text-[#918880]">A quick operations snapshot.</p></div></div><div className="mt-5 space-y-3">{[{ label: "Requests awaiting first reply", value: newCount, icon: Clock3 }, { label: "Booked plans", value: bookedCount, icon: CalendarDays }, ...(teamCount === null ? [] : [{ label: "Active team accounts", value: teamCount, icon: Users }])].map(({ label, value, icon: Icon }) => <div key={label} className="flex items-center justify-between gap-3 rounded-xl bg-[#faf9f7] px-3.5 py-3"><div className="flex min-w-0 items-center gap-2.5 text-xs text-[#756c65]"><Icon size={15} className="shrink-0 text-[#a95f65]" /><span>{label}</span></div>{loading ? <Skeleton className="h-4 w-7" /> : <span className="text-sm font-semibold">{value}</span>}</div>)}</div><div className="mt-4 flex items-start gap-2 rounded-xl border border-[#f0e8e2] bg-[#fffaf7] p-3 text-[11px] leading-5 text-[#80746c]"><ArrowUpRight size={15} className="mt-0.5 shrink-0 text-[#a95f65]" />Keep plan statuses current so the whole team can follow up with confidence.</div></section>
    </div>
    {loading && <section className="mt-5 rounded-2xl border border-[#eae7e1] bg-white p-4"><Skeleton className="h-5 w-36" /><div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{[0, 1, 2].map((item) => <div key={item} className="flex gap-3 rounded-xl border border-[#f0eeea] p-3"><Skeleton className="h-14 w-14 shrink-0" /><div className="flex-1"><Skeleton className="h-3 w-3/5" /><Skeleton className="mt-2 h-3 w-2/5" /><Skeleton className="mt-2 h-3 w-full" /></div></div>)}</div></section>}
    {catalogItems?.length > 0 && <section className="mt-5 overflow-hidden rounded-2xl border border-[#eae7e1] bg-white"><div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#efede8] px-5 py-4 sm:px-6"><div><h2 className="font-serif text-xl font-semibold">Your catalog</h2><p className="mt-1 text-xs text-[#918880]">A quick look at venues, dresses and services you offer.</p></div><Link href="/admin/catalog" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#a95f65] hover:text-[#81484d]">Manage catalog <ArrowRight size={13} /></Link></div><div className="grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-3">{catalogItems.slice(0, 3).map((item) => <article key={item._id} className="flex min-w-0 items-center gap-3 rounded-xl border border-[#f0eeea] p-3"><Image unoptimized src={item.imageUrl} alt="" width={56} height={56} className="h-14 w-14 shrink-0 rounded-lg bg-[#f5f3ef] object-cover" /><div className="min-w-0"><p className="truncate text-xs font-semibold">{item.name}</p><p className="mt-1 text-[10px] capitalize text-[#928a82]">{item.type === "service" ? item.details?.serviceType?.replaceAll("-", " ") || "Service" : item.type} · {item.active ? "Active" : "Hidden"}</p><p className="mt-1 truncate text-[10px] text-[#a09890]">{catalogSummary(item) || item.description}</p></div></article>)}</div></section>}
  </div>;
}
