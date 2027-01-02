"use client";

import { Fragment, useEffect, useMemo, useState } from "react";
import { CalendarDays, ChevronDown, Clock3, Mail, Phone, Search, SlidersHorizontal } from "lucide-react";
import { Skeleton } from "@/component/shared/LoadingSkeleton";

const STATUSES = ["new", "contacted", "quoted", "start", "booked", "closed"];
const statusClass = {
  new: "bg-[#fbf1e1] text-[#9a6b20]",
  contacted: "bg-[#eaf1f6] text-[#587e9e]",
  quoted: "bg-[#f0ebf8] text-[#7a5e9f]",
  start: "bg-[#f8ece9] text-[#a95f65]",
  booked: "bg-[#eaf3e9] text-[#52734e]",
  closed: "bg-[#f2efeb] text-[#726861]",
};
const dateLabel = (value) => value ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(new Date(`${value.slice(0, 10)}T00:00:00`)) : "—";
const money = (amount = 0) => new Intl.NumberFormat("en-BD", { style: "currency", currency: "BDT", maximumFractionDigits: 0 }).format(Number(amount) || 0);
const canManageStatus = (role) => role === "admin" || role === "manager";
const canUpdateProgress = (status) => status === "start";

export default function AdminRequests() {
  const [requests, setRequests] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState("");
  const [expandedId, setExpandedId] = useState("");
  const [role, setRole] = useState("staff");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch("/api/admin/requests", { cache: "no-store" }),
      fetch("/api/admin/session", { cache: "no-store" }),
    ]).then(async ([requestsResponse, sessionResponse]) => {
      const [data, session] = await Promise.all([
        requestsResponse.json().catch(() => ({})),
        sessionResponse.json().catch(() => ({})),
      ]);
      if (!requestsResponse.ok) throw new Error(data?.error?.message || "Could not load plan requests.");
      if (!sessionResponse.ok) throw new Error(session?.error?.message || "Could not verify your team role.");
      if (active) {
        setRequests(data.requests || []);
        setRole(session.admin?.role || "staff");
      }
    }).catch((requestError) => { if (active) setError(requestError.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const filtered = useMemo(() => requests.filter((request) => {
    const term = search.trim().toLowerCase();
    const matchesSearch = !term || [request.planToken, request.customer?.name, request.customer?.email, request.customer?.phone].some((value) => String(value || "").toLowerCase().includes(term));
    return matchesSearch && (filter === "all" || (request.status || "new") === filter);
  }), [requests, search, filter]);

  async function updateStatus(id, status) {
    setUpdating(id); setError(""); setNotice("");
    try {
      const response = await fetch(`/api/admin/requests/${id}/status`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data?.error?.message || "Could not update request status.");
      setRequests((current) => current.map((request) => request._id === id ? data.request : request));
      setNotice("Plan status updated.");
      window.setTimeout(() => setNotice(""), 2500);
    } catch (requestError) { setError(requestError.message); }
    finally { setUpdating(""); }
  }

  function updateProgressRequest(updatedRequest) {
    setRequests((current) => current.map((request) => request._id === updatedRequest._id ? updatedRequest : request));
  }

  return <div className="animate-enter">
    <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.17em] text-[#a95f65]">Operations</p><h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-[38px]">Plan requests</h1><p className="mt-2 text-sm text-[#898078]">Review enquiries, manage status and track the work in each plan.</p></div><div className="rounded-xl border border-[#eae7e1] bg-white px-4 py-2.5 text-xs text-[#827970]"><span className="font-semibold text-[#302b29]">{requests.length}</span> total requests</div></div>
    {error && <div role="alert" className="mt-5 rounded-xl border border-[#f1c8c5] bg-[#fff4f2] px-4 py-3 text-sm text-[#963d3d]">{error}</div>}
    {notice && <div role="status" className="mt-5 rounded-xl border border-[#d7e5d1] bg-[#f2f7ef] px-4 py-3 text-sm text-[#496744]">{notice}</div>}
    <section className="mt-6 overflow-hidden rounded-2xl border border-[#eae7e1] bg-white">
      <div className="flex flex-col gap-3 border-b border-[#efede8] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"><label className="relative block min-w-0 flex-1 sm:max-w-sm"><Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#9a9189]" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search token, name, email or phone" className="h-10 w-full rounded-xl border border-[#eae7e1] bg-[#fcfbf9] pl-9 pr-3 text-xs outline-none transition placeholder:text-[#a59c95] focus:border-[#bd8a85]" /></label><label className="relative flex items-center gap-2 text-xs text-[#827970]"><SlidersHorizontal size={15} /><span className="sr-only">Filter by status</span><select value={filter} onChange={(event) => setFilter(event.target.value)} className="h-10 min-w-36 appearance-none rounded-xl border border-[#eae7e1] bg-white pl-3 pr-9 text-xs font-medium capitalize text-[#514541] outline-none focus:border-[#bd8a85]"><option value="all">All statuses</option>{STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}</select><ChevronDown size={14} className="pointer-events-none absolute right-3 text-[#8a7d77]" /></label></div>
      {loading ? <div className="space-y-3 p-4">{[0, 1, 2, 3, 4].map((row) => <Skeleton key={row} className="h-16 rounded-xl" />)}</div> : filtered.length === 0 ? <div className="px-5 py-16 text-center"><CalendarDays className="mx-auto text-[#bd8a85]" size={26} /><p className="mt-3 text-sm font-semibold">{requests.length ? "No matching requests" : "No plan requests yet"}</p><p className="mt-1 text-xs text-[#918880]">{requests.length ? "Try a different search or status filter." : "New submissions will appear here."}</p></div> : <div className="overflow-x-auto"><table className="w-full min-w-[900px] text-left"><thead><tr className="bg-[#faf9f7] text-[10px] font-bold uppercase tracking-[.12em] text-[#948b83]"><th className="px-5 py-3.5">Couple</th><th className="px-4 py-3.5">Plan token</th><th className="px-4 py-3.5">Wedding date</th><th className="px-4 py-3.5">Guests</th><th className="px-4 py-3.5">Budget</th><th className="px-4 py-3.5">Estimate</th><th className="px-5 py-3.5">Status</th><th className="px-4 py-3.5">Work</th></tr></thead><tbody>{filtered.map((request) => {
        const status = request.status || "new";
        const canEdit = canManageStatus(role) || (role === "staff" && status === "quoted");
        const editableStatuses = role === "staff" ? ["quoted", "start"] : STATUSES;
        return <Fragment key={request._id}><tr className="border-t border-[#f0eeea] text-xs"><td className="px-5 py-4"><p className="font-semibold text-[#393330]">{request.customer?.name || "Unnamed couple"}</p><div className="mt-1 flex flex-col gap-1">{request.customer?.email && <a href={`mailto:${encodeURIComponent(request.customer.email)}`} className="inline-flex max-w-[230px] items-center gap-1.5 truncate text-[11px] text-[#796b63] hover:text-[#a95f65] hover:underline"><Mail size={12} className="shrink-0" />{request.customer.email}</a>}{request.customer?.phone && <a href={`tel:${request.customer.phone.replace(/[^\d+]/g, "")}`} className="inline-flex items-center gap-1.5 text-[11px] text-[#796b63] hover:text-[#a95f65] hover:underline"><Phone size={12} />{request.customer.phone}</a>}</div></td><td className="px-4 py-4"><code className="text-[10px] font-semibold tracking-wide text-[#8b5d60]">{request.planToken || "—"}</code></td><td className="px-4 py-4 text-[#5f5751]">{dateLabel(request.weddingDate)}</td><td className="px-4 py-4 text-[#5f5751]">{request.guests?.toLocaleString() || "—"}</td><td className="px-4 py-4 text-[#5f5751]">{money(request.budget)}</td><td className="px-4 py-4 font-semibold text-[#393330]">{money(request.estimatedTotal)}</td><td className="px-5 py-4">{canEdit ? <div className="relative inline-flex items-center"><select aria-label={`Status for ${request.customer?.name || "plan request"}`} disabled={updating === request._id} value={status} onChange={(event) => updateStatus(request._id, event.target.value)} className={`appearance-none rounded-full py-2 pl-3 pr-7 text-[10px] font-semibold capitalize outline-none disabled:opacity-60 ${statusClass[status] || statusClass.new}`}>{editableStatuses.map((value) => <option key={value} value={value}>{value}</option>)}</select><ChevronDown size={12} className="pointer-events-none absolute right-2" /></div> : <span className={`inline-flex rounded-full px-3 py-2 text-[10px] font-semibold capitalize ${statusClass[status] || statusClass.new}`}>{status}</span>}</td><td className="px-4 py-4">{status === "start" ? <button type="button" onClick={() => setExpandedId((current) => current === request._id ? "" : request._id)} className="inline-flex items-center gap-1.5 rounded-lg border border-[#eee5df] bg-white px-3 py-2 text-[10px] font-semibold text-[#755e58] hover:border-[#cdb4ab]"><Clock3 size={13} /> Progress <span className="rounded-full bg-[#f8f3ef] px-1.5 py-0.5">{request.progressUpdates?.length || 0}</span></button> : <span className="text-[10px] text-[#aaa19b]">—</span>}</td></tr>{status === "start" && expandedId === request._id && <tr className="border-t border-[#f0eeea] bg-[#fdfbf9]"><td colSpan={8} className="px-4 py-4 sm:px-6"><RequestProgress request={request} onUpdated={updateProgressRequest} /></td></tr>}</Fragment>;
      })}</tbody></table></div>}
      {!loading && filtered.length > 0 && <div className="border-t border-[#efede8] px-5 py-3 text-[11px] text-[#948b83]">{canManageStatus(role) ? "You can update plan status. Staff can start a quoted plan; work progress is available after it starts." : "Staff can move a quoted plan to Start, then update work progress."} Showing {filtered.length} of {requests.length} requests.</div>}
    </section>
  </div>;
}

function RequestProgress({ request, onUpdated }) {
  const [itemId, setItemId] = useState(request.items?.[0]?.itemId || "");
  const [percent, setPercent] = useState("0");
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const updates = [...(request.progressUpdates || [])].reverse();
  const allowed = canUpdateProgress(request.status || "new");

  async function submit(event) {
    event.preventDefault(); setSaving(true); setError("");
    try {
      const response = await fetch(`/api/admin/requests/${request._id}/progress`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ itemId, percent: Number(percent), note }) });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data?.error?.message || "Could not save this progress update.");
      onUpdated(data.request); setNote("");
    } catch (saveError) { setError(saveError.message); }
    finally { setSaving(false); }
  }

  return <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(280px,.9fr)]"><div><div className="flex items-center justify-between gap-3"><div><h3 className="font-serif text-lg font-semibold text-[#403936]">Work progress</h3><p className="mt-1 text-xs text-[#918880]">Updates are visible to managers, admins and the customer.</p></div></div>{updates.length ? <div className="mt-4 space-y-2">{updates.map((update) => <div key={update._id || `${update.itemId}-${update.updatedAt}`} className="rounded-xl border border-[#eee7e1] bg-white p-3"><div className="flex flex-wrap items-center justify-between gap-2"><p className="text-xs font-semibold text-[#514541]">{update.itemName} <span className="ml-1 text-[#a95f65]">{update.percent}%</span></p><p className="text-[10px] text-[#928a82]">{update.updatedBy?.email} · {update.updatedBy?.role}</p></div><div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#f0e9e4]"><div className="h-full rounded-full bg-[#a95f65]" style={{ width: `${update.percent}%` }} /></div><p className="mt-2 text-xs leading-5 text-[#756b65]">{update.note}</p><p className="mt-1 text-[10px] text-[#a0968f]">{new Date(update.updatedAt).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}</p></div>)}</div> : <p className="mt-4 rounded-xl border border-dashed border-[#e7ddd7] bg-white px-4 py-5 text-xs text-[#918880]">No work updates yet.</p>}</div><form onSubmit={submit} className="rounded-xl border border-[#eee7e1] bg-white p-4"><h3 className="text-sm font-semibold text-[#514541]">Add progress update</h3>{!allowed && <p className="mt-2 rounded-lg bg-[#fbf1e1] px-3 py-2 text-xs leading-5 text-[#87652d]">Work progress can only be added after a plan is started.</p>}{error && <p role="alert" className="mt-3 rounded-lg bg-[#fff4f2] px-3 py-2 text-xs text-[#963d3d]">{error}</p>}<label className="mt-3 block text-[11px] font-semibold text-[#766b65]">Plan service<select required value={itemId} onChange={(event) => setItemId(event.target.value)} disabled={!allowed || saving} className="mt-1.5 h-10 w-full rounded-lg border border-[#eae3dd] bg-white px-3 text-xs outline-none focus:border-[#bd8a85]">{request.items?.map((item) => <option key={item.itemId} value={item.itemId}>{item.name}</option>)}</select></label><label className="mt-3 block text-[11px] font-semibold text-[#766b65]">Completed<input required type="number" min="0" max="100" value={percent} onChange={(event) => setPercent(event.target.value)} disabled={!allowed || saving} className="mt-1.5 h-10 w-full rounded-lg border border-[#eae3dd] px-3 text-xs outline-none focus:border-[#bd8a85]" /><span className="mt-1 block text-[10px] font-normal text-[#9b9189]">Percentage of this service completed.</span></label><label className="mt-3 block text-[11px] font-semibold text-[#766b65]">Work update<textarea required minLength={3} maxLength={500} value={note} onChange={(event) => setNote(event.target.value)} disabled={!allowed || saving} placeholder="What has been done, and what is next?" rows={3} className="mt-1.5 w-full resize-y rounded-lg border border-[#eae3dd] px-3 py-2 text-xs leading-5 outline-none focus:border-[#bd8a85]" /></label><button type="submit" disabled={!allowed || saving || !request.items?.length} className="mt-3 inline-flex min-h-10 w-full items-center justify-center rounded-lg bg-[#a95f65] px-4 text-xs font-semibold text-white hover:bg-[#914e55] disabled:cursor-not-allowed disabled:opacity-50">{saving ? "Saving update…" : "Save work update"}</button></form></div>;
}
