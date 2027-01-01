"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Circle, Heart, Plus, Share2, Users, Wallet, X, AlertTriangle, ClipboardList, ChevronUp, CalendarDays } from "lucide-react";
import { getItemPrice, getRecommendations, planCategories, planItems } from "@/data/planCatalog";
import { useRouter } from "next/navigation";
import { useLocale } from "@/Component/shared/locale-context";

const formatMoney = (amount) => `৳${Math.round(amount).toLocaleString("en-BD")}`;
const checklist = ["Choose your wedding date", "Set a comfortable budget", "Make your guest list", "Find your venue"];

export default function ExplorePlan({ initialBudget, initialGuests, initialDate, initialDone, initialSelected }) {
  const router = useRouter();
  const { locale, t } = useLocale();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [weddingDate, setWeddingDate] = useState(initialDate || "");
  const [dateError, setDateError] = useState("");
  const [selectedIds, setSelectedIds] = useState(() => initialSelected.split(",").filter((id) => planItems.some((item) => item.id === id)));
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);
  const [shareMessage, setShareMessage] = useState("");
  const [done, setDone] = useState(() => initialDone.split("").slice(0, 4).map((value) => value === "1"));
  const selectedItems = useMemo(() => planItems.filter((item) => selectedIds.includes(item.id)), [selectedIds]);
  const recommendations = useMemo(() => getRecommendations(initialBudget, initialGuests), [initialBudget, initialGuests]);
  const recommendationIds = useMemo(() => new Set(recommendations.map((item) => item.id)), [recommendations]);
  const total = selectedItems.reduce((sum, item) => sum + getItemPrice(item, initialGuests), 0);
  const remaining = initialBudget - total;
  const visibleCategories = planCategories.filter((category) => selectedCategory === "all" || category.id === selectedCategory);
  const overviewParams = new URLSearchParams({ budget: String(initialBudget), guests: String(initialGuests), done: done.map((value) => value ? "1" : "0").join(""), selected: selectedIds.join(",") });
  if (weddingDate) overviewParams.set("date", weddingDate);
  const overviewHref = `/plan-overview?${overviewParams.toString()}`;

  useEffect(() => {
    const url = new URL(window.location.href);
    if (selectedIds.length) url.searchParams.set("selected", selectedIds.join(","));
    else url.searchParams.delete("selected");
    url.searchParams.set("done", done.map((value) => value ? "1" : "0").join(""));
    if (weddingDate) url.searchParams.set("date", weddingDate);
    else url.searchParams.delete("date");
    window.history.replaceState(null, "", url);
  }, [selectedIds, done, weddingDate]);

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
    if (weddingDate) url.searchParams.set("date", weddingDate);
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

  const openOverview = () => {
    if (!weddingDate) {
      setDateError(t("Choose your wedding date before opening the overview."));
      document.getElementById("explore-wedding-date")?.focus();
      document.getElementById("explore-wedding-date")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const now = new Date();
    const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    if (weddingDate < today) {
      setDateError(t("Choose today or a future wedding date."));
      document.getElementById("explore-wedding-date")?.focus();
      document.getElementById("explore-wedding-date")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setDateError("");
    router.push(overviewHref);
  };

  return (
    <main className="min-h-screen bg-[#fbf8f5] px-4 pb-28 pt-4 sm:px-7 sm:pt-10 lg:px-10 lg:pb-20">
      <div className="mx-auto max-w-7xl">
        <Link href="/#planner" className="group mb-8 inline-flex items-center gap-2 rounded-full bg-[#a95f65] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#914e55]"><ArrowLeft size={16} /> {t("Back to your planner")}</Link>
        <div className="mt-7 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#a95f65]">{t("Your wedding, thoughtfully planned")}</p><h1 className="mt-2 font-serif text-4xl tracking-[-.035em] text-[#342725] sm:text-5xl">{t("Explore your plan")}</h1><p className="mt-3 max-w-2xl leading-7 text-[#766b66]">{t("We matched venues and wedding essentials to your guest count and budget. Add what feels right; your estimate updates as you go.")}</p></div>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={sharePlan} className="inline-flex w-fit items-center justify-center gap-2 rounded-full border border-[#ddc9c2] bg-white px-5 py-3 text-sm font-semibold text-[#88555a] transition hover:border-[#a95f65] hover:bg-[#fffaf8]"><Share2 size={16} /> {t("Share plan")}</button>
          </div>
        </div>
        {shareMessage && <p role="status" className="mt-3 text-sm text-[#6e625d]">{shareMessage}</p>}

        <section className="mt-7 rounded-2xl border border-[#eadbd4] bg-white p-4 shadow-sm sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-5">
          <div className="flex items-start gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#f8efeb] text-[#a95f65]"><CalendarDays size={18} /></span>
            <div><label htmlFor="explore-wedding-date" className="block text-sm font-semibold text-[#514541]">{t("Wedding date")} <span className="text-[#a95f65]">*</span></label><p className="mt-1 text-xs text-[#91847d]">{t("Choose the date so your plan and service timing are set correctly.")}</p></div>
          </div>
          <div className="mt-4 sm:mt-0 sm:w-64">
            <input id="explore-wedding-date" type="date" required value={weddingDate} aria-invalid={Boolean(dateError)} aria-describedby={dateError ? "explore-wedding-date-error" : undefined} onChange={(event) => { setWeddingDate(event.target.value); setDateError(""); }} className={`h-11 w-full rounded-xl border bg-white px-3 text-sm text-[#514541] outline-none transition focus:ring-4 focus:ring-[#a95f65]/10 ${dateError ? "border-[#c84b4b] focus:border-[#c84b4b]" : "border-[#e8dcd5] focus:border-[#a95f65]"}`} />
            {dateError && <p id="explore-wedding-date-error" role="alert" className="mt-2 text-xs font-medium text-[#b74646]">{dateError}</p>}
          </div>
        </section>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <SummaryTile icon={<Wallet size={18} />} label={t("Your budget")} value={formatMoney(initialBudget)} />
          <SummaryTile icon={<Users size={18} />} label={t("Guests")} value={`${initialGuests} ${t("people")}`} />
          <SummaryTile icon={<Heart size={18} />} label={t("Wedding date")} value={weddingDate ? new Date(`${weddingDate}T12:00:00`).toLocaleDateString(locale === "bn" ? "bn-BD" : "en-GB", { day: "numeric", month: "short", year: "numeric" }) : t("Choose a date above")} />
        </div>

        <div className="mt-8 grid items-start gap-7 lg:grid-cols-[1fr_350px]">
          <div className="min-w-0">
            <section className="rounded-[1.5rem] border border-[#eee5df] bg-white p-5 shadow-sm sm:p-7">
              <div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-[#a95f65]">Matched for your plan</p><h2 className="mt-2 font-serif text-2xl text-[#342725]">A good place to start</h2></div><p className="text-xs text-[#978982]">Suggestions use your budget and guest count</p></div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{recommendations.map((item) => <RecommendationCard key={item.id} item={item} guests={initialGuests} selected={selectedIds.includes(item.id)} onToggle={() => toggleItem(item.id)} />)}</div>
              {recommendations.length === 0 && <p className="mt-5 rounded-xl bg-[#fbf8f5] p-4 text-sm text-[#766b66]">No venue can currently fit this guest count. Try a larger guest-friendly venue or adjust the number of guests.</p>}
            </section>

            <section className="mt-7 rounded-[1.5rem] border border-[#eee5df] bg-white p-5 shadow-sm sm:p-7">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-[#a95f65]">{t("Build your celebration")}</p><h2 className="mt-2 font-serif text-2xl text-[#342725]">{t("Pick the pieces you love")}</h2><p className="mt-2 text-xs text-[#978982]">{t("Everything is grouped by service category. Choose a category above to filter.")}</p></div><div className="flex gap-2 overflow-x-auto pb-1">{[{ id: "all", label: "Everything" }, ...planCategories].map((category) => { const count = category.id === "all" ? planItems.length : planItems.filter((item) => item.category === category.id).length; return <button key={category.id} type="button" aria-pressed={selectedCategory === category.id} onClick={() => setSelectedCategory(category.id)} className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-semibold transition ${selectedCategory === category.id ? "bg-[#a95f65] text-white" : "bg-[#f7f1ed] text-[#776a64] hover:bg-[#f0e4df]"}`}>{t(category.label)}<span className={`rounded-full px-1.5 py-0.5 text-[10px] ${selectedCategory === category.id ? "bg-white/20" : "bg-white"}`}>{count}</span></button>; })}</div></div>
              <div className="mt-6 space-y-8">{visibleCategories.map((category) => {
                const categoryItems = planItems.filter((item) => item.category === category.id);
                return <section key={category.id} aria-labelledby={`category-${category.id}`}>
                  <div className="mb-3 flex items-center justify-between gap-3 border-b border-[#f0e9e4] pb-2.5"><h3 id={`category-${category.id}`} className="font-serif text-xl text-[#51413d]">{t(category.label)}</h3><span className="text-xs text-[#978982]">{categoryItems.length} {t(categoryItems.length === 1 ? "option" : "options")}</span></div>
                  <div className="grid gap-3 sm:grid-cols-2">{categoryItems.map((item) => <PlanItemCard key={item.id} item={item} guests={initialGuests} selected={selectedIds.includes(item.id)} recommended={recommendationIds.has(item.id)} onToggle={() => toggleItem(item.id)} />)}</div>
                </section>;
              })}</div>
            </section>
          </div>   

          <aside className="lg:sticky lg:top-4">
            <section className="hidden rounded-[1.5rem] border border-[#eee5df] bg-white p-5 shadow-[0_16px_50px_-38px_rgba(52,39,37,.45)] sm:p-6 lg:block">
              <div className="flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-[.17em] text-[#a95f65]">{t("Your selections")}</p><h2 className="mt-1 font-serif text-2xl text-[#342725]">{t("Plan summary")}</h2></div><span className="rounded-full bg-[#f8efeb] px-3 py-1 text-xs font-semibold text-[#a95f65]">{selectedItems.length} {t("items")}</span></div>
              <div className="mt-5 flex items-center justify-between rounded-xl bg-[#fbf8f5] p-4"><span className="text-sm text-[#766b66]">Estimated total</span><span className={`text-lg font-bold ${remaining < 0 ? "text-[#b74646]" : "text-[#342725]"}`}>{formatMoney(total)}</span></div>
              <div className="mt-3 flex items-center justify-between px-1 text-xs text-[#938780]"><span>{remaining >= 0 ? "Left in your budget" : "Over your budget"}</span><span className={remaining < 0 ? "font-bold text-[#b74646]" : "font-semibold text-[#6d876b]"}>{formatMoney(Math.abs(remaining))}</span></div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#f1e9e4]"><div className={`h-full rounded-full transition-all ${remaining < 0 ? "bg-[#c94d4d]" : "bg-[#a95f65]"}`} style={{ width: `${Math.min((total / initialBudget) * 100, 100)}%` }} /></div>
              {remaining < 0 && <div role="alert" className="mt-4 flex gap-3 rounded-xl border border-[#f1c8c5] bg-[#fff4f2] p-3.5 text-sm text-[#963d3d]"><AlertTriangle size={18} className="mt-0.5 shrink-0" /><p><strong>Budget alert.</strong> Your choices are {formatMoney(Math.abs(remaining))} over budget. Remove an item or choose a lower-cost option to get back within your budget.</p></div>}
              {selectedItems.length === 0 && <p className="mt-5 rounded-xl border border-dashed border-[#e8dcd5] p-4 text-center text-sm leading-6 text-[#8a7d77]">Add a venue or service to start building your estimate.</p>}
              <div className="mt-4 max-h-[310px] space-y-2 overflow-y-auto">{selectedItems.map((item) => <div key={item.id} className="flex items-start justify-between gap-3 rounded-xl bg-[#fcfaf8] px-3 py-2.5"><div className="min-w-0"><p className="text-[10px] font-bold uppercase tracking-wide text-[#a95f65]">{planCategories.find((category) => category.id === item.category)?.label ?? "Wedding service"}</p><p className="mt-0.5 truncate text-sm font-semibold text-[#514541]">{item.name}</p><p className="mt-0.5 text-xs text-[#988b84]">{formatMoney(getItemPrice(item, initialGuests))}{item.perDay ? " · per day" : ""}</p></div><button type="button" onClick={() => toggleItem(item.id)} aria-label={`Remove ${item.name}`} className="rounded-full p-1 text-[#a5928b] hover:bg-[#f4e7e2] hover:text-[#a95f65]"><X size={16} /></button></div>)}</div>
              <button type="button" onClick={sharePlan} className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#a95f65] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#914e55]"><Share2 size={15} /> {t("Share this plan")}</button>
              <button type="button" onClick={openOverview} className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-[#ddc9c2] bg-white px-5 py-3 text-sm font-semibold text-[#88555a] transition hover:border-[#a95f65] hover:bg-[#fffaf8]"><ClipboardList size={15} /> {t("Overview your plan")} <ArrowRight size={15} /></button>
              <p className="mt-3 text-center text-[11px] leading-5 text-[#a0928c]">Estimates are planning guides. Confirm final prices and availability with each provider.</p>
            </section>

            <section className="mt-5 rounded-[1.5rem] border border-[#eee5df] bg-white p-5 sm:p-6"><div className="flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-[#a95f65]">Your first steps</p><p className="mt-1 text-sm font-semibold text-[#514541]">Planning checklist</p></div><span className="text-xs font-bold text-[#a95f65]">{done.filter(Boolean).length}/{checklist.length}</span></div><div className="mt-4 space-y-3">{checklist.map((task, index) => <button type="button" key={task} onClick={() => toggleDone(index)} className="flex w-full items-center gap-2.5 text-left text-xs text-[#71645f]"><span className={done[index] ? "text-[#a95f65]" : "text-[#d7c9c2]"}>{done[index] ? <Check size={16} /> : <Circle size={16} />}</span>{task}</button>)}</div></section>
          </aside>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#f3eae4] px-5 py-5 sm:px-7"><div><p className="font-serif text-xl text-[#342725]">Need a little inspiration?</p><p className="mt-1 text-sm text-[#766b66]">Browse the full collection and keep shaping your day.</p></div><Link href="/#venue" className="inline-flex items-center gap-2 text-sm font-semibold text-[#a95f65] hover:text-[#874950]">Explore venues <ArrowRight size={16} /></Link></div>
      </div>

      {selectedItems.length > 0 && <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#eadbd4] bg-white/95 p-3 shadow-[0_-10px_35px_-24px_rgba(52,39,37,.5)] backdrop-blur lg:hidden" style={{ paddingBottom: "max(.75rem, env(safe-area-inset-bottom))" }}>
        <button type="button" onClick={() => setIsSummaryOpen(true)} aria-haspopup="dialog" aria-expanded={isSummaryOpen} className="mx-auto flex w-full max-w-xl items-center gap-3 rounded-2xl bg-[#a95f65] px-4 py-3 text-left text-white shadow-sm transition active:scale-[.99]">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15"><ClipboardList size={19} /></span>
          <span className="min-w-0 flex-1"><span className="block text-sm font-semibold">Plan summary · {selectedItems.length} {selectedItems.length === 1 ? "item" : "items"}</span><span className="mt-0.5 block text-xs text-white/75">Tap to review what you added</span></span>
          <span className="shrink-0 text-sm font-bold">{formatMoney(total)}</span><ChevronUp size={17} className="shrink-0 text-white/80" />
        </button>
      </div>}

      {isSummaryOpen && selectedItems.length > 0 && <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#211916]/45 p-3 backdrop-blur-[2px] sm:items-center" onClick={() => setIsSummaryOpen(false)}>
        <section role="dialog" aria-modal="true" aria-labelledby="mobile-plan-summary-title" onClick={(event) => event.stopPropagation()} className="w-full max-w-lg overflow-hidden rounded-[1.5rem] border border-[#eee5df] bg-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-[#f0e9e4] px-5 py-4"><div><p className="text-[10px] font-bold uppercase tracking-[.17em] text-[#a95f65]">Your selections</p><h2 id="mobile-plan-summary-title" className="mt-1 font-serif text-2xl text-[#342725]">Plan summary</h2></div><button type="button" onClick={() => setIsSummaryOpen(false)} aria-label="Close plan summary" className="rounded-full bg-[#f8efeb] p-2 text-[#8a716b] hover:bg-[#f0e0dc]"><X size={18} /></button></div>
          <div className="max-h-[58dvh] overflow-y-auto px-5 py-4">
            <div className="flex items-center justify-between rounded-xl bg-[#fbf8f5] p-4"><span className="text-sm text-[#766b66]">Estimated total</span><span className={`text-lg font-bold ${remaining < 0 ? "text-[#b74646]" : "text-[#342725]"}`}>{formatMoney(total)}</span></div>
            <div className="mt-2 flex items-center justify-between px-1 text-xs text-[#938780]"><span>{remaining >= 0 ? "Left in your budget" : "Over your budget"}</span><span className={remaining < 0 ? "font-bold text-[#b74646]" : "font-semibold text-[#6d876b]"}>{formatMoney(Math.abs(remaining))}</span></div>
            {remaining < 0 && <div role="alert" className="mt-3 rounded-xl border border-[#f1c8c5] bg-[#fff4f2] p-3 text-sm text-[#963d3d]"><strong>Budget alert.</strong> Your selections are {formatMoney(Math.abs(remaining))} over budget.</div>}
            <div className="mt-4 space-y-2">{selectedItems.map((item) => <div key={item.id} className="flex items-start justify-between gap-3 rounded-xl border border-[#f0e9e4] px-3 py-3"><div className="min-w-0"><p className="text-[10px] font-bold uppercase tracking-wide text-[#a95f65]">{planCategories.find((category) => category.id === item.category)?.label ?? "Wedding service"}</p><p className="mt-0.5 text-sm font-semibold text-[#514541]">{item.name}</p><p className="mt-1 text-xs text-[#988b84]">{formatMoney(getItemPrice(item, initialGuests))}{item.perDay ? " · per day" : ""}</p></div><button type="button" onClick={() => toggleItem(item.id)} aria-label={`Remove ${item.name}`} className="rounded-full p-2 text-[#a5928b] hover:bg-[#f4e7e2] hover:text-[#a95f65]"><X size={15} /></button></div>)}</div>
          </div>
          <div className="border-t border-[#f0e9e4] p-4"><button type="button" onClick={() => setIsSummaryOpen(false)} className="w-full rounded-full bg-[#a95f65] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#914e55]">Keep exploring</button></div>
        </section>
      </div>}
    </main>
  );
}

function SummaryTile({ icon, label, value }) {
  return <div className="flex items-center gap-3 rounded-2xl border border-[#eee5df] bg-white px-4 py-4"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f8efeb] text-[#a95f65]">{icon}</div><div className="min-w-0"><p className="text-xs text-[#938780]">{label}</p><p className="mt-0.5 truncate text-sm font-semibold text-[#342725]">{value}</p></div></div>;
}

function RecommendationCard({ item, guests, selected, onToggle }) {
  const { t } = useLocale();
  return <article className="overflow-hidden rounded-xl border border-[#eee5df] bg-[#fffdfa]">{item.image && <div className="relative h-32"><Image src={item.image} alt={item.name} fill sizes="(max-width: 768px) 100vw, 30vw" className="object-cover" /></div>}<div className="p-4"><div className="flex items-center justify-between gap-2"><span className="rounded-full bg-[#f7eeea] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#a95f65]">{t(item.categoryLabel)}</span>{item.fitsBudget ? <span className="text-[10px] font-semibold text-[#6d876b]">{t("Good budget fit")}</span> : <span className="text-[10px] font-semibold text-[#b0783b]">{t("Stretch option")}</span>}</div><h3 className="mt-3 text-sm font-semibold text-[#342725]">{item.name}</h3><p className="mt-1 line-clamp-2 text-xs leading-5 text-[#8a7d77]">{item.description}</p><div className="mt-3 flex items-center justify-between gap-2"><span className="text-sm font-bold text-[#514541]">{formatMoney(getItemPrice(item, guests))}</span><button type="button" onClick={onToggle} className={`rounded-full px-3 py-1.5 text-xs font-semibold ${selected ? "bg-[#f5e8e5] text-[#a95f65]" : "bg-[#a95f65] text-white hover:bg-[#914e55]"}`}>{selected ? t("Added") : t("Add")}</button></div></div></article>;
}

function PlanItemCard({ item, guests, selected, recommended, onToggle }) {
  const { t } = useLocale();
  return <article className={`flex flex-col justify-between rounded-xl border p-4 transition ${selected ? "border-[#bd7779] bg-[#fffaf8]" : "border-[#eee5df] bg-[#fffdfa] hover:border-[#ddc9c2]"}`}><div className="flex items-start justify-between gap-3"><div><h4 className="text-sm font-semibold text-[#342725]">{item.name}</h4><p className="mt-1 text-xs leading-5 text-[#8a7d77]">{item.description}</p></div>{recommended && <span className="shrink-0 rounded-full bg-[#f4f1e8] px-2 py-1 text-[9px] font-bold uppercase tracking-wide text-[#8f7849]">{t("Suggested")}</span>}</div><div className="mt-4 flex items-center justify-between gap-3"><span className="text-sm font-bold text-[#514541]">{formatMoney(getItemPrice(item, guests))}{item.perGuest && <span className="ml-1 text-[10px] font-normal text-[#9a8d86]">{t("for")} {guests}</span>}{item.perDay && <span className="ml-1 text-[10px] font-normal text-[#9a8d86]">{t("per day")}</span>}</span><button type="button" onClick={onToggle} className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition ${selected ? "bg-[#f5e8e5] text-[#a95f65]" : "bg-[#a95f65] text-white hover:bg-[#914e55]"}`}>{selected ? <><Check size={13} /> {t("Added")}</> : <><Plus size={13} /> {t("Add")}</>}</button></div></article>;
}
