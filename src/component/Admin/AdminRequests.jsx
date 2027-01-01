"use client";

import { useEffect, useMemo, useState } from "react";
import { CalendarDays, ChevronDown, Search, SlidersHorizontal } from "lucide-react";
import { Skeleton } from "@/component/shared/LoadingSkeleton";

const STATUSES = ["new", "contacted", "quoted", "booked", "closed"];
const dateLabel = (value) => value ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(new Date(`${value.slice(0, 10)}T00:00:00`)) : "—";
const money = (amount = 0) => new Intl.NumberFormat("en-BD", { style: "currency", currency: "BDT", maximumFractionDigits: 0 }).format(Number(amount) || 0);
const statusClass = { new: "bg-[#fbf1e1] text-[#9a6b20]", contacted: "bg-[#eaf1f6] text-[#587e9e]", quoted: "bg-[#f0ebf8] text-[#7a5e9f]", booked: "bg-[#eaf3e9] text-[#52734e]", closed: "bg-[#f2efeb] text-[#726861]" };

export default function AdminRequests() {
  const [requests, setRequests] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/admin/requests", { cache: "no-store" }).then(async (response) => { const data = await response.json().catch(() => ({})); if (!response.ok) throw new Error(data?.error?.message || "Could not load plan requests."); if (active) setRequests(data.requests || []); }).catch((requestError) => { if (active) setError(requestError.message); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const filtered = useMemo(() => requests.filter((request) => {
    const term = search.trim().toLowerCase();
    const matchesSearch = !term || [request.planToken, request.customer?.name, request.customer?.email, request.customer?.phone].some((value) => String(value || "").toLowerCase().includes(term));
    return matchesSearch && (filter === "all" || (request.status || "new") === filter);
  }), [requests, search, filter]);

  async function updateStatus(id, status) {
    setUpdating(id);
    setError("");
    setNotice("");
    try {
      const response = await fetch(`/api/admin/requests/${id}/status`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data?.error?.message || "Could not update request status.");
      setRequests((current) => current.map((request) => request._id === id ? data.request : request));
      setNotice("Request status updated.");
      window.setTimeout(() => setNotice(""), 2500);
    } catch (requestError) { setError(requestError.message); }
    finally { setUpdating(""); }
  }

  return <div className="animate-enter"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.17em] text-[#a95f65]">Operations</p><h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-[38px]">Plan requests</h1><p className="mt-2 text-sm text-[#898078]">Review couple enquiries and keep each follow-up moving.</p></div><div className="rounded-xl border border-[#eae7e1] bg-white px-4 py-2.5 text-xs text-[#827970]"><span className="font-semibold text-[#302b29]">{requests.length}</span> total requests</div></div>
    {error && <div role="alert" className="mt-5 rounded-xl border border-[#f1c8c5] bg-[#fff4f2] px-4 py-3 text-sm text-[#963d3d]">{error}</div>}{notice && <div role="status" className="mt-5 rounded-xl border border-[#d7e5d1] bg-[#f2f7ef] px-4 py-3 text-sm text-[#496744]">{notice}</div>}
    <section className="mt-6 overflow-hidden rounded-2xl border border-[#eae7e1] bg-white"><div className="flex flex-col gap-3 border-b border-[#efede8] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"><label className="relative block min-w-0 flex-1 sm:max-w-sm"><Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#9a9189]" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search token, name, email or phone" className="h-10 w-full rounded-xl border border-[#eae7e1] bg-[#fcfbf9] pl-9 pr-3 text-xs outline-none transition placeholder:text-[#a59c95] focus:border-[#bd8a85]" /></label><label className="relative flex items-center gap-2 text-xs text-[#827970]"><SlidersHorizontal size={15} /><span className="sr-only">Filter by status</span><select value={filter} onChange={(event) => setFilter(event.target.value)} className="h-10 min-w-36 appearance-none rounded-xl border border-[#eae7e1] bg-white pl-3 pr-9 text-xs font-medium capitalize text-[#514541] outline-none focus:border-[#bd8a85]"><option value="all">All statuses</option>{STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}</select><ChevronDown size={14} className="pointer-events-none absolute right-3 text-[#8a7d77]" /></label></div>
      {loading ? <div className="overflow-x-auto p-4"><div className="min-w-[720px]"><div className="flex gap-4 rounded-lg bg-[#faf9f7] p-3">{[0, 1, 2, 3, 4, 5].map((item) => <Skeleton key={item} className="h-3 flex-1" />)}</div><div className="mt-2 space-y-2">{[0, 1, 2, 3, 4].map((row) => <div key={row} className="flex items-center gap-4 border-b border-[#f1efeb] px-2 py-4">{[0, 1, 2, 3, 4, 5].map((cell) => <Skeleton key={cell} className={`h-3 ${cell === 0 ? "w-32" : "flex-1"}`} />)}</div>)}</div></div></div> : filtered.length === 0 ? <div className="px-5 py-16 text-center"><CalendarDays className="mx-auto text-[#bd8a85]" size={26} /><p className="mt-3 text-sm font-semibold">{requests.length ? "No matching requests" : "No plan requests yet"}</p><p className="mt-1 text-xs text-[#918880]">{requests.length ? "Try a different search or status filter." : "New submissions will appear here."}</p></div> : <div className="overflow-x-auto"><table className="w-full min-w-[850px] text-left"><thead><tr className="bg-[#faf9f7] text-[10px] font-bold uppercase tracking-[.12em] text-[#948b83]"><th className="px-5 py-3.5">Couple</th><th className="px-4 py-3.5">Plan token</th><th className="px-4 py-3.5">Wedding date</th><th className="px-4 py-3.5">Guests</th><th className="px-4 py-3.5">Budget</th><th className="px-4 py-3.5">Estimate</th><th className="px-5 py-3.5">Status</th></tr></thead><tbody>{filtered.map((request) => <tr key={request._id} className="border-t border-[#f0eeea] text-xs"><td className="px-5 py-4"><p className="font-semibold text-[#393330]">{request.customer?.name || "Unnamed couple"}</p><p className="mt-1 text-[11px] text-[#928a82]">{request.customer?.email || request.customer?.phone || "No contact details"}</p></td><td className="px-4 py-4"><code className="text-[10px] font-semibold tracking-wide text-[#8b5d60]">{request.planToken || "—"}</code></td><td className="px-4 py-4 text-[#5f5751]">{dateLabel(request.weddingDate)}</td><td className="px-4 py-4 text-[#5f5751]">{request.guests?.toLocaleString() || "—"}</td><td className="px-4 py-4 text-[#5f5751]">{money(request.budget)}</td><td className="px-4 py-4 font-semibold text-[#393330]">{money(request.estimatedTotal)}</td><td className="px-5 py-4"><div className="relative inline-flex items-center"><span className={`pointer-events-none absolute left-2.5 h-1.5 w-1.5 rounded-full ${request.status === "booked" ? "bg-[#57815b]" : request.status === "new" ? "bg-[#b17b2c]" : "bg-[#9a8e84]"}`} /><select aria-label={`Status for ${request.customer?.name || "plan request"}`} disabled={updating === request._id} value={request.status || "new"} onChange={(event) => updateStatus(request._id, event.target.value)} className={`appearance-none rounded-full py-2 pl-6 pr-7 text-[10px] font-semibold capitalize outline-none disabled:opacity-60 ${statusClass[request.status] || statusClass.new}`}><option value="new">New</option><option value="contacted">Contacted</option><option value="quoted">Quoted</option><option value="booked">Booked</option><option value="closed">Closed</option></select><ChevronDown size={12} className="pointer-events-none absolute right-2" /></div></td></tr>)}</tbody></table></div>}
      {!loading && filtered.length > 0 && <div className="border-t border-[#efede8] px-5 py-3 text-[11px] text-[#948b83]">Showing {filtered.length} of {requests.length} requests</div>}
    </section>
  </div>;
}
