"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, CalendarDays, CheckCircle2, Clock3, KeyRound, LoaderCircle, LogOut, MapPin, PackageCheck, Users, Wallet } from "lucide-react";
import { useLocale } from "@/component/shared/locale-context";

const money = (amount) => `৳${Math.round(Number(amount) || 0).toLocaleString("en-BD")}`;
const statusNames = { new: "Received", contacted: "Team contacted", quoted: "Quote prepared", start: "Work started", booked: "Booked", closed: "Closed" };
const statusTones = { new: "bg-[#fff5e8] text-[#9a6b24]", contacted: "bg-[#edf4ff] text-[#4d6f9e]", quoted: "bg-[#f3effa] text-[#765f9b]", start: "bg-[#f8ece9] text-[#a95f65]", booked: "bg-[#edf6ec] text-[#4e784e]", closed: "bg-[#f2f0ed] text-[#766b65]" };

export default function CustomerDashboard() {
  const { t } = useLocale();
  const [customer, setCustomer] = useState(null);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [signedOut, setSignedOut] = useState(false);
  const [token, setToken] = useState("");
  const [linking, setLinking] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadDashboard() {
    try {
      const sessionResponse = await fetch("/api/customer/session", { cache: "no-store" });
      if (!sessionResponse.ok) { setSignedOut(true); return; }
      const session = await sessionResponse.json();
      setCustomer(session.customer);
      const planResponse = await fetch("/api/customer/plans", { cache: "no-store" });
      const data = await planResponse.json().catch(() => ({}));
      if (!planResponse.ok) throw new Error(data?.error?.message || "Could not load your plans.");
      setPlans(data.plans || []);
    } catch (loadError) { setError(loadError.message || "Could not load your dashboard."); }
    finally { setLoading(false); }
  }

  useEffect(() => {
    const timer = window.setTimeout(() => { void loadDashboard(); }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  async function linkPlan(event) {
    event.preventDefault(); setError(""); setMessage(""); setLinking(true);
    try {
      const response = await fetch("/api/customer/plans/link", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ planToken: token }) });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data?.error?.message || "Could not link this plan.");
      setToken(""); setMessage(`Plan ${data.planToken} is now linked to your account.`);
      await loadDashboard();
    } catch (linkError) { setError(linkError.message || "Could not link this plan."); }
    finally { setLinking(false); }
  }

  async function signOut() {
    await fetch("/api/customer/session", { method: "DELETE" }).catch(() => {});
    window.location.assign("/login");
  }

  if (loading) return <main className="min-h-screen bg-[#fbf8f5] px-4 py-16"><div className="mx-auto max-w-5xl animate-pulse"><div className="h-8 w-48 rounded bg-[#eadbd4]" /><div className="mt-5 h-32 rounded-3xl bg-white" /><div className="mt-5 h-60 rounded-3xl bg-white" /></div></main>;
  if (signedOut) return <main className="grid min-h-screen place-items-center bg-[#fbf8f5] px-4 py-16"><section className="max-w-md rounded-3xl border border-[#eadbd4] bg-white p-8 text-center shadow-sm"><KeyRound className="mx-auto text-[#a95f65]" size={30} /><h1 className="mt-4 font-serif text-3xl text-[#342725]">Sign in to view your plans</h1><p className="mt-2 text-sm leading-6 text-[#83766f]">Your Wish dashboard is available after you sign in to your customer account.</p><Link href="/login" className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#a95f65] px-6 text-sm font-semibold text-white">Sign in <ArrowRight size={15} /></Link></section></main>;

  const activePlans = plans.filter((plan) => !["closed"].includes(plan.status)).length;
  const bookedPlans = plans.filter((plan) => plan.status === "booked").length;
  return <main className="min-h-screen bg-[#fbf8f5] px-4 pb-16 pt-10 sm:px-7 sm:pt-14"><div className="mx-auto max-w-5xl"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-[#a95f65]">{t("Your Wish account")}</p><h1 className="mt-2 font-serif text-4xl text-[#342725]">{t("Welcome, ")}{customer?.name?.split(" ")[0] || "there"}</h1><p className="mt-2 text-sm text-[#83766f]">{t("Follow your submitted plans and the latest updates from our team.")}</p></div><button type="button" onClick={signOut} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#e8dcd5] bg-white px-4 text-xs font-semibold text-[#786a63] hover:border-[#c9aaa1]"><LogOut size={14} /> {t("Sign out")}</button></div>
    {error && <p role="alert" className="mt-5 rounded-xl border border-[#f1c8c5] bg-[#fff4f2] px-4 py-3 text-sm text-[#963d3d]">{error}</p>}{message && <p role="status" className="mt-5 rounded-xl border border-[#d8e7d5] bg-[#f3f8f1] px-4 py-3 text-sm text-[#3e6244]">{message}</p>}
    <section className="mt-7 grid gap-3 sm:grid-cols-3"><Metric icon={<PackageCheck size={18} />} label={t("Total plans")} value={plans.length} /><Metric icon={<Clock3 size={18} />} label={t("In progress")} value={activePlans} /><Metric icon={<CheckCircle2 size={18} />} label={t("Booked")} value={bookedPlans} /></section>
    <section className="mt-7 rounded-3xl border border-[#eadbd4] bg-white p-5 shadow-sm sm:p-7"><div className="flex flex-wrap items-end justify-between gap-4"><div><h2 className="font-serif text-2xl text-[#342725]">{t("Your plans")}</h2><p className="mt-1 text-xs text-[#91847d]">{t("Status and details for plans linked to your account.")}</p></div><Link href="/explore-plan" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#a95f65] hover:underline">{t("Build another plan")} <ArrowRight size={14} /></Link></div>
      {plans.length ? <div className="mt-5 space-y-4">{plans.map((plan) => <article key={plan._id || plan.planToken} className="rounded-2xl border border-[#eee5df] bg-[#fffdfa] p-4 sm:p-5"><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-[10px] font-bold uppercase tracking-[.15em] text-[#9a8d86]">{t("Plan token")}</p><p className="mt-1 font-mono text-sm font-bold tracking-wide text-[#51413d]">{plan.planToken}</p></div><span className={`rounded-full px-3 py-1.5 text-[11px] font-semibold ${statusTones[plan.status] || statusTones.new}`}>{t(statusNames[plan.status] || plan.status)}</span></div><div className="mt-4 grid gap-3 border-t border-[#f0e9e4] pt-4 text-xs sm:grid-cols-4"><Info icon={<CalendarDays size={14} />} label={t("Wedding date")} value={plan.weddingDate} /><Info icon={<MapPin size={14} />} label={t("Location")} value={plan.eventLocation} /><Info icon={<Users size={14} />} label={t("Guests")} value={Number(plan.guests).toLocaleString("en-BD")} /><Info icon={<Wallet size={14} />} label={t("Estimate")} value={money(plan.estimatedTotal)} /></div><div className="mt-4 border-t border-[#f0e9e4] pt-4"><p className="text-xs font-semibold text-[#514541]">{t("Selected services")}</p><div className="mt-2 flex flex-wrap gap-2">{plan.items?.map((item) => <span key={item.itemId} className="rounded-full bg-[#f8efeb] px-3 py-1.5 text-[11px] text-[#735d57]">{item.name}</span>)}</div></div>{plan.progressUpdates?.length > 0 && <div className="mt-4 border-t border-[#f0e9e4] pt-4"><p className="text-xs font-semibold text-[#514541]">Work progress</p><div className="mt-3 space-y-2">{[...plan.progressUpdates].reverse().map((update) => <div key={update._id || `${update.itemId}-${update.updatedAt}`} className="rounded-xl border border-[#eee5df] bg-white p-3"><div className="flex flex-wrap items-center justify-between gap-2"><p className="text-xs font-semibold text-[#514541]">{update.itemName}</p><span className="text-[11px] font-semibold text-[#a95f65]">{update.percent}%</span></div><div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#f0e9e4]"><div className="h-full rounded-full bg-[#a95f65]" style={{ width: `${update.percent}%` }} /></div><p className="mt-2 text-xs leading-5 text-[#756b65]">{update.note}</p><p className="mt-1 text-[10px] text-[#9a8d86]">{update.updatedBy?.email} · {new Date(update.updatedAt).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}</p></div>)}</div></div>}<p className="mt-3 text-[10px] text-[#9a8d86]">{t("Last updated")} {new Date(plan.updatedAt || plan.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</p></article>)}</div> : <div className="mt-5 rounded-2xl border border-dashed border-[#e8dcd5] bg-[#fdfbf9] px-5 py-8 text-center"><PackageCheck className="mx-auto text-[#bd8a85]" size={25} /><p className="mt-3 text-sm font-semibold text-[#514541]">{t("No plans linked yet")}</p><p className="mx-auto mt-1 max-w-md text-xs leading-5 text-[#91847d]">{t("If you submitted a plan before creating your account, enter its plan token below. Use the same email address you used when submitting it.")}</p></div>}</section>
    <section className="mt-5 rounded-3xl border border-[#eadbd4] bg-white p-5 shadow-sm sm:p-6"><div className="flex items-start gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#f8efeb] text-[#a95f65]"><KeyRound size={17} /></span><div><h2 className="text-sm font-semibold text-[#514541]">{t("Link a plan with its token")}</h2><p className="mt-1 text-xs leading-5 text-[#91847d]">{t("Use the token from your success message. The plan email must match your signed-in account email.")}</p></div></div><form onSubmit={linkPlan} className="mt-4 flex flex-col gap-2 sm:flex-row"><input required value={token} onChange={(event) => setToken(event.target.value.toUpperCase())} placeholder="WISH-0123ABCDEF456789" className="h-11 min-w-0 flex-1 rounded-xl border border-[#e8dcd5] px-3.5 font-mono text-sm font-semibold tracking-wide outline-none focus:border-[#a95f65]" /><button disabled={linking} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#a95f65] px-5 text-sm font-semibold text-white disabled:opacity-60">{linking ? <><LoaderCircle size={15} className="animate-spin" /> {t("Linking…")}</> : t("Link plan")}</button></form></section>
    </div></main>;
}

function Metric({ icon, label, value }) { return <div className="flex items-center gap-3 rounded-2xl border border-[#eee5df] bg-white p-4"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#f8efeb] text-[#a95f65]">{icon}</span><div><p className="text-[11px] text-[#91847d]">{label}</p><p className="mt-0.5 text-xl font-semibold text-[#342725]">{value}</p></div></div>; }
function Info({ icon, label, value }) { return <p className="flex items-start gap-2 text-[#92857e]"><span className="mt-0.5 text-[#a95f65]">{icon}</span><span><span className="block">{label}</span><strong className="mt-1 block text-[#514541]">{value || "—"}</strong></span></p>; }
