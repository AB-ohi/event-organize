"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Circle, Heart, Plus, Share2, Users, Wallet, X, AlertTriangle, Sparkles } from "lucide-react";
import { getItemPrice, getRecommendations, planCategories, planItems } from "@/data/planCatalog";

const formatMoney = (amount) => `৳${Math.round(amount).toLocaleString("en-BD")}`;
const checklist = ["Choose your wedding date", "Set a comfortable budget", "Make your guest list", "Find your venue"];

export default function ExplorePlan({ initialBudget, initialGuests, initialDate, initialDone, initialSelected }) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedIds, setSelectedIds] = useState(() => initialSelected.split(",").filter((id) => planItems.some((item) => item.id === id)));
  const [shareMessage, setShareMessage] = useState("");
  const [done, setDone] = useState(() => initialDone.split("").slice(0, 4).map((value) => value === "1"));
  const selectedItems = useMemo(() => planItems.filter((item) => selectedIds.includes(item.id)), [selectedIds]);
  const recommendations = useMemo(() => getRecommendations(initialBudget, initialGuests), [initialBudget, initialGuests]);
  const recommendationIds = useMemo(() => new Set(recommendations.map((item) => item.id)), [recommendations]);
  const total = selectedItems.reduce((sum, item) => sum + getItemPrice(item, initialGuests), 0);
  const remaining = initialBudget - total;
  const visibleItems = planItems.filter((item) => selectedCategory === "all" || item.category === selectedCategory);
  const overviewParams = new URLSearchParams({ budget: String(initialBudget), guests: String(initialGuests), done: done.map((value) => value ? "1" : "0").join(""), selected: selectedIds.join(",") });
  if (initialDate) overviewParams.set("date", initialDate);
  const overviewHref = `/plan-overview?${overviewParams.toString()}`;

  useEffect(() => {
    const url = new URL(window.location.href);
    if (selectedIds.length) url.searchParams.set("selected", selectedIds.join(","));
    else url.searchParams.delete("selected");
    url.searchParams.set("done", done.map((value) => value ? "1" : "0").join(""));
    window.history.replaceState(null, "", url);
  }, [selectedIds, done]);

  const toggleItem = (id) => setSelectedIds((current) => {
    if (current.includes(id)) return current.filter((itemId) => itemId !== id);
    const item = planItems.find((candidate) => candidate.id === id);
    if (!item) return current;
    const group = item.choiceGroup ?? item.category;
    return [...current.filter((itemId) => {
      const existing = planItems.find((candidate) => candidate.id === itemId);
      return (existing?.choiceGroup ?? existing?.category) !== group;
    }), id];
  });
  const toggleDone = (index) => setDone((current) => current.map((value, itemIndex) => itemIndex === index ? !value : value));

  const sharePlan = async () => {
    const url = new URL(window.location.href);
    url.searchParams.set("budget", String(initialBudget));
    url.searchParams.set("guests", String(initialGuests));
    url.searchParams.set("done", done.map((value) => value ? "1" : "0").join(""));
    if (initialDate) url.searchParams.set("date", initialDate);
    if (selectedIds.length) url.searchParams.set("selected", selectedIds.join(","));
    else url.searchParams.delete("selected");
    try {
      if (navigator.share) {
        await navigator.share({ title: "Our wedding plan", text: "Take a look at the wedding plan we are putting together.", url: url.toString() });
      } else {
        await navigator.clipboard.writeText(url.toString());
        setShareMessage("Plan link copied. Send it to someone planning with you.");
        window.setTimeout(() => setShareMessage(""), 3500);
      }
    } catch (error) {
      if (error?.name !== "AbortError") setShareMessage("Could not share right now. You can copy the page link from your browser.");
      window.setTimeout(() => setShareMessage(""), 3500);
    }
  };

  return (
    <main className="min-h-screen bg-[#fbf8f5] px-4 pb-20 pt-28 sm:px-7 sm:pt-32 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Link href="/#planner" className="inline-flex items-center gap-2 text-sm font-semibold text-[#8c716b] transition hover:text-[#a95f65]"><ArrowLeft size={16} /> Back to your planner</Link>
        <div className="mt-7 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#a95f65]">Your wedding, thoughtfully planned</p><h1 className="mt-2 font-serif text-4xl tracking-[-.035em] text-[#342725] sm:text-5xl">Explore your plan</h1><p className="mt-3 max-w-2xl leading-7 text-[#766b66]">We matched venues and wedding essentials to your guest count and budget. Add what feels right; your estimate updates as you go.</p></div>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={sharePlan} className="inline-flex w-fit items-center justify-center gap-2 rounded-full border border-[#ddc9c2] bg-white px-5 py-3 text-sm font-semibold text-[#88555a] transition hover:border-[#a95f65] hover:bg-[#fffaf8]"><Share2 size={16} /> Share plan</button>
            <Link href={overviewHref} className="inline-flex w-fit items-center justify-center gap-2 rounded-full bg-[#a95f65] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#914e55]"><Sparkles size={16} /> Overview your plan <ArrowRight size={15} /></Link>
          </div>
        </div>
        {shareMessage && <p role="status" className="mt-3 text-sm text-[#6e625d]">{shareMessage}</p>}

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <SummaryTile icon={<Wallet size={18} />} label="Your budget" value={formatMoney(initialBudget)} />
          <SummaryTile icon={<Users size={18} />} label="Guests" value={`${initialGuests} people`} />
          <SummaryTile icon={<Heart size={18} />} label="Wedding date" value={initialDate ? new Date(`${initialDate}T12:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "Not set yet"} />
        </div>

        <div className="mt-8 grid items-start gap-7 lg:grid-cols-[1fr_350px]">
          <div className="min-w-0">
            <section className="rounded-[1.5rem] border border-[#eee5df] bg-white p-5 shadow-sm sm:p-7">
              <div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-[#a95f65]">Matched for your plan</p><h2 className="mt-2 font-serif text-2xl text-[#342725]">A good place to start</h2></div><p className="text-xs text-[#978982]">Suggestions use your budget and guest count</p></div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{recommendations.map((item) => <RecommendationCard key={item.id} item={item} guests={initialGuests} selected={selectedIds.includes(item.id)} onToggle={() => toggleItem(item.id)} />)}</div>
              {recommendations.length === 0 && <p className="mt-5 rounded-xl bg-[#fbf8f5] p-4 text-sm text-[#766b66]">No venue can currently fit this guest count. Try a larger guest-friendly venue or adjust the number of guests.</p>}
            </section>

            <section className="mt-7 rounded-[1.5rem] border border-[#eee5df] bg-white p-5 shadow-sm sm:p-7">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-[#a95f65]">Build your celebration</p><h2 className="mt-2 font-serif text-2xl text-[#342725]">Pick the pieces you love</h2><p className="mt-2 text-xs text-[#978982]">Each card is labelled by service. Pick a category to filter the list.</p></div><div className="flex gap-2 overflow-x-auto pb-1">{[{ id: "all", label: "Everything" }, ...planCategories].map((category) => { const count = category.id === "all" ? planItems.length : planItems.filter((item) => item.category === category.id).length; return <button key={category.id} type="button" aria-pressed={selectedCategory === category.id} onClick={() => setSelectedCategory(category.id)} className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-semibold transition ${selectedCategory === category.id ? "bg-[#a95f65] text-white" : "bg-[#f7f1ed] text-[#776a64] hover:bg-[#f0e4df]"}`}>{category.label}<span className={`rounded-full px-1.5 py-0.5 text-[10px] ${selectedCategory === category.id ? "bg-white/20" : "bg-white"}`}>{count}</span></button>; })}</div></div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">{visibleItems.map((item) => <PlanItemCard key={item.id} item={item} categoryLabel={planCategories.find((category) => category.id === item.category)?.label ?? "Wedding service"} guests={initialGuests} selected={selectedIds.includes(item.id)} recommended={recommendationIds.has(item.id)} onFilter={() => setSelectedCategory(item.category)} onToggle={() => toggleItem(item.id)} />)}</div>
            </section>
          </div>   

          <aside className="lg:sticky lg:top-28">
            <section className="rounded-[1.5rem] border border-[#eee5df] bg-white p-5 shadow-[0_16px_50px_-38px_rgba(52,39,37,.45)] sm:p-6">
              <div className="flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-[.17em] text-[#a95f65]">Your selections</p><h2 className="mt-1 font-serif text-2xl text-[#342725]">Plan summary</h2></div><span className="rounded-full bg-[#f8efeb] px-3 py-1 text-xs font-semibold text-[#a95f65]">{selectedItems.length} items</span></div>
              <div className="mt-5 flex items-center justify-between rounded-xl bg-[#fbf8f5] p-4"><span className="text-sm text-[#766b66]">Estimated total</span><span className={`text-lg font-bold ${remaining < 0 ? "text-[#b74646]" : "text-[#342725]"}`}>{formatMoney(total)}</span></div>
              <div className="mt-3 flex items-center justify-between px-1 text-xs text-[#938780]"><span>{remaining >= 0 ? "Left in your budget" : "Over your budget"}</span><span className={remaining < 0 ? "font-bold text-[#b74646]" : "font-semibold text-[#6d876b]"}>{formatMoney(Math.abs(remaining))}</span></div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#f1e9e4]"><div className={`h-full rounded-full transition-all ${remaining < 0 ? "bg-[#c94d4d]" : "bg-[#a95f65]"}`} style={{ width: `${Math.min((total / initialBudget) * 100, 100)}%` }} /></div>
              {remaining < 0 && <div role="alert" className="mt-4 flex gap-3 rounded-xl border border-[#f1c8c5] bg-[#fff4f2] p-3.5 text-sm text-[#963d3d]"><AlertTriangle size={18} className="mt-0.5 shrink-0" /><p><strong>Budget alert.</strong> Your choices are {formatMoney(Math.abs(remaining))} over budget. Remove an item or choose a lower-cost option to get back within your budget.</p></div>}
              {selectedItems.length === 0 && <p className="mt-5 rounded-xl border border-dashed border-[#e8dcd5] p-4 text-center text-sm leading-6 text-[#8a7d77]">Add a venue or service to start building your estimate.</p>}
              <div className="mt-4 max-h-[310px] space-y-2 overflow-y-auto">{selectedItems.map((item) => <div key={item.id} className="flex items-start justify-between gap-3 rounded-xl bg-[#fcfaf8] px-3 py-2.5"><div className="min-w-0"><p className="text-[10px] font-bold uppercase tracking-wide text-[#a95f65]">{planCategories.find((category) => category.id === item.category)?.label ?? "Wedding service"}</p><p className="mt-0.5 truncate text-sm font-semibold text-[#514541]">{item.name}</p><p className="mt-0.5 text-xs text-[#988b84]">{formatMoney(getItemPrice(item, initialGuests))}</p></div><button type="button" onClick={() => toggleItem(item.id)} aria-label={`Remove ${item.name}`} className="rounded-full p-1 text-[#a5928b] hover:bg-[#f4e7e2] hover:text-[#a95f65]"><X size={16} /></button></div>)}</div>
              <button type="button" onClick={sharePlan} className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#a95f65] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#914e55]"><Share2 size={15} /> Share this plan</button>
              <p className="mt-3 text-center text-[11px] leading-5 text-[#a0928c]">Estimates are planning guides. Confirm final prices and availability with each provider.</p>
            </section>

            <section className="mt-5 rounded-[1.5rem] border border-[#eee5df] bg-white p-5 sm:p-6"><div className="flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-[#a95f65]">Your first steps</p><p className="mt-1 text-sm font-semibold text-[#514541]">Planning checklist</p></div><span className="text-xs font-bold text-[#a95f65]">{done.filter(Boolean).length}/{checklist.length}</span></div><div className="mt-4 space-y-3">{checklist.map((task, index) => <button type="button" key={task} onClick={() => toggleDone(index)} className="flex w-full items-center gap-2.5 text-left text-xs text-[#71645f]"><span className={done[index] ? "text-[#a95f65]" : "text-[#d7c9c2]"}>{done[index] ? <Check size={16} /> : <Circle size={16} />}</span>{task}</button>)}</div></section>
          </aside>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#f3eae4] px-5 py-5 sm:px-7"><div><p className="font-serif text-xl text-[#342725]">Need a little inspiration?</p><p className="mt-1 text-sm text-[#766b66]">Browse the full collection and keep shaping your day.</p></div><Link href="/#venue" className="inline-flex items-center gap-2 text-sm font-semibold text-[#a95f65] hover:text-[#874950]">Explore venues <ArrowRight size={16} /></Link></div>
      </div>
    </main>
  );
}

function SummaryTile({ icon, label, value }) {
  return <div className="flex items-center gap-3 rounded-2xl border border-[#eee5df] bg-white px-4 py-4"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f8efeb] text-[#a95f65]">{icon}</div><div className="min-w-0"><p className="text-xs text-[#938780]">{label}</p><p className="mt-0.5 truncate text-sm font-semibold text-[#342725]">{value}</p></div></div>;
}

function RecommendationCard({ item, guests, selected, onToggle }) {
  return <article className="overflow-hidden rounded-xl border border-[#eee5df] bg-[#fffdfa]">{item.image && <div className="relative h-32"><Image src={item.image} alt={item.name} fill sizes="(max-width: 768px) 100vw, 30vw" className="object-cover" /></div>}<div className="p-4"><div className="flex items-center justify-between gap-2"><span className="rounded-full bg-[#f7eeea] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#a95f65]">{item.categoryLabel}</span>{item.fitsBudget ? <span className="text-[10px] font-semibold text-[#6d876b]">Good budget fit</span> : <span className="text-[10px] font-semibold text-[#b0783b]">Stretch option</span>}</div><h3 className="mt-3 text-sm font-semibold text-[#342725]">{item.name}</h3><p className="mt-1 line-clamp-2 text-xs leading-5 text-[#8a7d77]">{item.description}</p><div className="mt-3 flex items-center justify-between gap-2"><span className="text-sm font-bold text-[#514541]">{formatMoney(getItemPrice(item, guests))}</span><button type="button" onClick={onToggle} className={`rounded-full px-3 py-1.5 text-xs font-semibold ${selected ? "bg-[#f5e8e5] text-[#a95f65]" : "bg-[#a95f65] text-white hover:bg-[#914e55]"}`}>{selected ? "Added" : "Add"}</button></div></div></article>;
}

function PlanItemCard({ item, categoryLabel, guests, selected, recommended, onFilter, onToggle }) {
  return <article className={`flex flex-col justify-between rounded-xl border p-4 transition ${selected ? "border-[#bd7779] bg-[#fffaf8]" : "border-[#eee5df] bg-[#fffdfa] hover:border-[#ddc9c2]"}`}><div><div className="mb-3 flex items-center justify-between gap-2"><button type="button" onClick={onFilter} className="rounded-full bg-[#f7eeea] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#a95f65] transition hover:bg-[#f0e0dc]">{categoryLabel}</button>{recommended && <span className="shrink-0 rounded-full bg-[#f4f1e8] px-2 py-1 text-[9px] font-bold uppercase tracking-wide text-[#8f7849]">Suggested</span>}</div><h3 className="text-sm font-semibold text-[#342725]">{item.name}</h3><p className="mt-1 text-xs leading-5 text-[#8a7d77]">{item.description}</p></div><div className="mt-4 flex items-center justify-between gap-3"><span className="text-sm font-bold text-[#514541]">{formatMoney(getItemPrice(item, guests))}{item.perGuest && <span className="ml-1 text-[10px] font-normal text-[#9a8d86]">for {guests}</span>}</span><button type="button" onClick={onToggle} className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition ${selected ? "bg-[#f5e8e5] text-[#a95f65]" : "bg-[#a95f65] text-white hover:bg-[#914e55]"}`}>{selected ? <><Check size={13} /> Added</> : <><Plus size={13} /> Add</>}</button></div></article>;
}
