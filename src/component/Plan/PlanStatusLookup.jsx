"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, Search } from "lucide-react";
import { useLocale } from "@/component/shared/locale-context";

const money = (amount) => `৳${Math.round(Number(amount) || 0).toLocaleString("en-BD")}`;
const statusLabel = { new: "Received", contacted: "Team contacted", quoted: "Quote prepared", start: "Work started", booked: "Booked", closed: "Closed" };

export default function PlanStatusLookup({ initialToken = "" }) {
  const { t } = useLocale();
  const [token, setToken] = useState(initialToken.toUpperCase());
  const [request, setRequest] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!initialToken) return;
    fetch(`/api/plan-requests/${encodeURIComponent(initialToken)}`, { cache: "no-store" })
      .then(async (response) => {
        const data = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(data?.error?.message || "No plan was found for that token.");
        setRequest(data.request);
      })
      .catch((lookupError) => setError(lookupError.message || "Could not look up the plan."));
  }, [initialToken]);

  async function lookup(event) {
    event.preventDefault();
    setLoading(true); setError(""); setRequest(null);
    try {
      const response = await fetch(`/api/plan-requests/${encodeURIComponent(token.trim())}`, { cache: "no-store" });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data?.error?.message || "No plan was found for that token.");
      setRequest(data.request);
    } catch (lookupError) { setError(lookupError.message || "Could not look up the plan."); }
    finally { setLoading(false); }
  }

  return <main className="min-h-screen bg-[#fbf8f5] px-4 py-12 sm:py-20"><div className="mx-auto max-w-xl"><Link href="/explore-plan" className="inline-flex items-center gap-2 text-sm font-medium text-[#806b64] hover:text-[#a95f65]"><ArrowLeft size={16} /> {t("Back to planning")}</Link><section className="mt-6 rounded-[1.5rem] border border-[#eadbd4] bg-white p-6 shadow-sm sm:p-8"><p className="text-xs font-bold uppercase tracking-[.18em] text-[#a95f65]">{t("Plan follow-up")}</p><h1 className="mt-2 font-serif text-3xl text-[#342725]">{t("Look up your plan")}</h1><p className="mt-2 text-sm leading-6 text-[#83766f]">{t("Enter the unique token shown after you submitted your plan.")}</p><form onSubmit={lookup} className="mt-5 flex flex-col gap-3 sm:flex-row"><input required aria-label={t("Plan token")} value={token} onChange={(event) => setToken(event.target.value.toUpperCase())} placeholder="WISH-0123ABCDEF456789" className="h-11 min-w-0 flex-1 rounded-xl border border-[#e8dcd5] px-3.5 text-sm font-semibold tracking-wide outline-none focus:border-[#a95f65]" /><button disabled={loading} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#a95f65] px-5 text-sm font-semibold text-white disabled:opacity-60"><Search size={16} /> {loading ? t("Searching…") : t("Find plan")}</button></form>{error && <p role="alert" className="mt-4 rounded-xl border border-[#f1c8c5] bg-[#fff4f2] px-4 py-3 text-sm text-[#963d3d]">{error}</p>}{request && <div className="mt-6 rounded-2xl bg-[#fbf8f5] p-4 sm:p-5"><div className="flex flex-wrap items-center justify-between gap-3"><strong className="break-all text-sm tracking-wide text-[#51413d]">{request.planToken}</strong><span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold capitalize text-[#80575a]">{t(statusLabel[request.status] || request.status)}</span></div><div className="mt-4 grid gap-3 text-xs sm:grid-cols-2"><Info label={t("Wedding date")} value={request.weddingDate} /><Info label={t("Event location")} value={request.eventLocation} /><Info label={t("Guest count")} value={Number(request.guests).toLocaleString("en-BD")} /><Info label={t("Budget")} value={money(request.budget)} /><Info label={t("Current estimate")} value={money(request.estimatedTotal)} /></div><div className="mt-4 border-t border-[#e9dfd8] pt-4"><p className="text-xs font-semibold text-[#514541]">{t("Selected services")}</p><ul className="mt-2 space-y-2">{request.items?.map((item) => <li key={item.itemId} className="flex justify-between gap-3 text-xs text-[#776b65]"><span>{item.name}</span><span className="shrink-0">{money(item.estimatedPrice)}</span></li>)}</ul></div></div>}</section></div></main>;
}

function Info({ label, value }) { return <p><span className="block text-[#958981]">{label}</span><strong className="mt-1 block text-[#514541]">{value || "—"}</strong></p>; }
