"use client";

import { useMemo, useState } from "react";
import { ArrowRight, CalendarDays, Check, Circle, Heart, Users } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLocale } from "@/component/shared/locale-context";

const allocations = [
  { name: "Venue & setup", share: 0.35, color: "bg-[#a95f65]" },
  { name: "Food & hospitality", share: 0.25, color: "bg-[#d6a16c]" },
  { name: "Photo & memories", share: 0.15, color: "bg-[#8d9b83]" },
  { name: "Outfits & beauty", share: 0.15, color: "bg-[#8d829d]" },
  { name: "The little extras", share: 0.1, color: "bg-[#d6bd8c]" },
];

const tasks = ["Choose your wedding date", "Set a comfortable budget", "Make your guest list", "Find your venue"];
const formatMoney = (amount) => `৳${Math.round(amount).toLocaleString("en-BD")}`;
const localToday = () => {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};

export default function WeddingPlanner() {
  const router = useRouter();
  const { t } = useLocale();
  const [budget, setBudget] = useState(800000);
  const [guests, setGuests] = useState(250);
  const [date, setDate] = useState("");
  const [dateError, setDateError] = useState("");
  const [checked, setChecked] = useState([false, false, false, false]);
  const progress = useMemo(() => Math.round((checked.filter(Boolean).length / tasks.length) * 100), [checked]);

  const explorePlan = () => {
    if (!date || date < localToday()) {
      setDateError(!date ? t("Choose your wedding date to continue.") : t("Choose today or a future date."));
      document.getElementById("wedding-date")?.focus();
      return;
    }

    setDateError("");
    const params = new URLSearchParams({ budget: String(budget), guests: String(guests), done: checked.map((value) => value ? "1" : "0").join("") });
    params.set("date", date);
    router.push(`/explore-plan?${params.toString()}`);
  };

  return (
    <section id="planner" className="scroll-mt-24 bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
          <div><p className="text-xs font-bold uppercase tracking-[.22em] text-[#a95f65]">{t("Your first happy step")}</p><h2 className="mt-3 max-w-2xl font-serif text-4xl leading-tight tracking-[-.035em] text-[#342725] sm:text-5xl">{t("A little plan makes room for a lot of magic.")}</h2><p className="mt-4 max-w-2xl leading-7 text-[#766b66]">{t("Start with the big picture. Adjust your budget and guest count to see a simple guide shaped around your day.")}</p></div>
          <div className="flex items-center gap-3 rounded-2xl border border-[#eee4df] bg-[#fbf8f5] px-4 py-3"><div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#a95f65]"><Heart size={18} /></div><p className="text-sm text-[#6e625d]">{t("Made for celebrations")}<br /><span className="font-semibold text-[#342725]">{t("big, small and in between")}</span></p></div>
        </div>

        <div className="grid overflow-hidden rounded-[1.7rem] border border-[#eee5df] bg-[#fbf8f5] shadow-[0_18px_60px_-42px_rgba(60,38,30,.35)] lg:grid-cols-[.92fr_1.08fr]">
          <div className="p-6 sm:p-9 lg:p-10">
            <div className="flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-[#a95f65]">{t("Your starting point")}</p><h3 className="mt-2 font-serif text-2xl text-[#342725]">{t("Make it yours")}</h3></div><div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#a95f65]"><CalendarDays size={19} /></div></div>
            <label htmlFor="wedding-date" className="mt-8 block text-sm font-semibold text-[#514541]">{t("When are you celebrating?")}</label>
            <input id="wedding-date" type="date" required aria-invalid={Boolean(dateError)} aria-describedby={dateError ? "wedding-date-error" : undefined} value={date} onChange={(event) => { setDate(event.target.value); setDateError(""); }} className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#514541] outline-none transition focus:ring-4 focus:ring-[#a95f65]/10 ${dateError ? "border-[#c84b4b] focus:border-[#c84b4b]" : "border-[#e8dcd5] focus:border-[#a95f65]"}`} />
            {dateError && <p id="wedding-date-error" role="alert" className="mt-2 text-xs font-medium text-[#b74646]">{dateError}</p>}
            <div className="mt-7 flex items-center justify-between"><label htmlFor="guest-count" className="text-sm font-semibold text-[#514541]">{t("Guest list")}</label><span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-[#a95f65]"><Users size={15} />{guests}</span></div>
            <input id="guest-count" type="range" min="30" max="600" step="10" value={guests} onChange={(event) => setGuests(Number(event.target.value))} className="mt-4 h-2 w-full cursor-pointer accent-[#a95f65]" />
            <div className="mt-1 flex justify-between text-xs text-[#9a8d86]"><span>30 guests</span><span>600 guests</span></div>
            <div className="mt-8 flex items-end justify-between gap-4"><div><label htmlFor="wedding-budget" className="text-sm font-semibold text-[#514541]">{t("Your comfortable budget")}</label><p className="mt-1 font-serif text-3xl text-[#342725]">{formatMoney(budget)}</p></div><span className="pb-1 text-xs text-[#9a8d86]">BDT</span></div>
            <input id="wedding-budget" type="range" min="100000" max="5000000" step="50000" value={budget} onChange={(event) => setBudget(Number(event.target.value))} className="mt-4 h-2 w-full cursor-pointer accent-[#a95f65]" />
            <div className="mt-1 flex justify-between text-xs text-[#9a8d86]"><span>৳1 lakh</span><span>৳50 lakh</span></div>
            <div className="mt-8 rounded-2xl bg-white p-5"><div className="flex items-center justify-between"><div><p className="text-sm font-semibold text-[#514541]">{t("Your planning checklist")}</p><p className="mt-1 text-xs text-[#9a8d86]">{t("A few easy first steps")}</p></div><span className="text-sm font-bold text-[#a95f65]">{progress}%</span></div><div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#f2e9e4]"><div className="h-full rounded-full bg-[#a95f65] transition-all" style={{ width: `${progress}%` }} /></div><div className="mt-4 grid gap-2 sm:grid-cols-2">{tasks.map((task, index) => <button key={task} type="button" onClick={() => setChecked((current) => current.map((value, itemIndex) => itemIndex === index ? !value : value))} className="flex items-center gap-2 text-left text-xs text-[#71645f]"><span className={checked[index] ? "text-[#a95f65]" : "text-[#d7c9c2]"}>{checked[index] ? <Check size={16} /> : <Circle size={16} />}</span>{t(task)}</button>)}</div></div>
          </div>

          <div className="border-t border-[#eee5df] bg-white p-6 sm:p-9 lg:border-l lg:border-t-0 lg:p-10">
            <div className="flex items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-[#a95f65]">{t("A thoughtful estimate")}</p><h3 className="mt-2 font-serif text-2xl text-[#342725]">{t("A budget with breathing room")}</h3><p className="mt-2 max-w-md text-sm leading-6 text-[#8a7d77]">{t("A flexible starting split to help you plan. You can shape every part around what matters most.")}</p></div><div className="hidden h-11 w-11 items-center justify-center rounded-full bg-[#f8efeb] text-[#a95f65] sm:flex"><Heart size={18} /></div></div>
            <div className="mt-8 flex h-3 overflow-hidden rounded-full bg-[#f1e9e4]">{allocations.map((item) => <div key={item.name} className={`${item.color} transition-all`} style={{ width: `${item.share * 100}%` }} />)}</div>
            <div className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2">{allocations.map((item) => <div key={item.name} className="flex items-center justify-between gap-3"><div className="flex items-center gap-2.5"><span className={`h-2.5 w-2.5 rounded-full ${item.color}`} /><span className="text-sm text-[#71645f]">{t(item.name)}</span></div><span className="text-sm font-semibold text-[#514541]">{formatMoney(budget * item.share)}</span></div>)}</div>
            <div className="mt-8 rounded-2xl bg-[#fbf8f5] p-5 sm:p-6"><p className="text-xs font-bold uppercase tracking-[.16em] text-[#a95f65]">{t("A note for your guest count")}</p><p className="mt-2 text-sm leading-6 text-[#6e625d]">{t("For ")}<strong className="text-[#342725]">{guests}{t(" guests")}</strong>{t(" start by exploring venues that fit your celebration comfortably. Final costs depend on your venue, date and choices.")}</p><Link href="#venue" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#a95f65] hover:text-[#874950]">{t("Explore venues")} <ArrowRight size={15} /></Link></div>
            <button type="button" onClick={explorePlan} className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#a95f65] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#914e55]">{t("Explore my plan")} <ArrowRight size={16} /></button>
            <p className="mt-5 text-xs leading-5 text-[#a0928c]">{t("Planning estimate only. Vendor prices and availability are confirmed directly with each provider.")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
