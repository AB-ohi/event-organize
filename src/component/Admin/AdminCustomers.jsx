"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, ShieldCheck, UserRound, Users } from "lucide-react";
import { Skeleton } from "@/component/shared/LoadingSkeleton";

export default function AdminCustomers() {
  const [customers, setCustomers] = useState([]);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function load() {
    setError("");
    try {
      const response = await fetch("/api/admin/customers", {
        cache: "no-store",
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok)
        throw new Error(
          data?.error?.message || "Could not load customer accounts.",
        );
      setCustomers(data.customers || []);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void Promise.resolve().then(load);
  }, []);

  async function updateCustomer(customer) {
    const active = !customer.active;
    setBusyId(customer._id);
    setError("");
    setNotice("");
    try {
      const response = await fetch(
        `/api/admin/customers/${encodeURIComponent(customer._id)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ active }),
        },
      );
      const data = await response.json().catch(() => ({}));
      if (!response.ok)
        throw new Error(
          data?.error?.message || "Could not update customer access.",
        );
      setCustomers((current) =>
        current.map((item) =>
          item._id === customer._id ? data.customer : item,
        ),
      );
      setNotice(
        active
          ? "Customer account activated."
          : "Customer account deactivated.",
      );
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusyId("");
    }
  }

  const visibleCustomers = useMemo(
    () =>
      customers.filter((customer) => {
        const matchesQuery =
          `${customer.name} ${customer.email} ${customer.phone}`
            .toLowerCase()
            .includes(query.trim().toLowerCase());
        return (
          matchesQuery &&
          (filter === "all" ||
            (filter === "active" ? customer.active : !customer.active))
        );
      }),
    [customers, filter, query],
  );
  const activeCount = customers.filter((customer) => customer.active).length;

  return (
    <div className="animate-enter">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.17em] text-[#a95f65]">
            Customer accounts
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-[38px]">
            Customers
          </h1>
          <p className="mt-2 text-sm text-[#898078]">
            Review customer signups and control account access.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setLoading(true);
            void load();
          }}
          className="rounded-full border border-[#eae7e1] bg-white px-4 py-2.5 text-xs font-semibold text-[#514541] hover:bg-[#faf8f5]"
        >
          Refresh list
        </button>
      </div>
      {error && (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-[#f1c8c5] bg-[#fff4f2] px-4 py-3 text-sm text-[#963d3d]"
        >
          {error}
        </div>
      )}
      {notice && (
        <div
          role="status"
          className="mt-5 rounded-xl border border-[#d7e5d1] bg-[#f2f7ef] px-4 py-3 text-sm text-[#496744]"
        >
          {notice}
        </div>
      )}
      <section className="mt-6 grid gap-3 sm:grid-cols-3">
        <Metric
          icon={Users}
          label="Registered customers"
          value={
            loading ? <Skeleton className="mt-1 h-6 w-8" /> : customers.length
          }
        />
        <Metric
          icon={ShieldCheck}
          label="Active accounts"
          value={loading ? <Skeleton className="mt-1 h-6 w-8" /> : activeCount}
        />
        <Metric
          icon={UserRound}
          label="Deactivated"
          value={
            loading ? (
              <Skeleton className="mt-1 h-6 w-8" />
            ) : (
              customers.length - activeCount
            )
          }
        />
      </section>
      <section className="mt-5 overflow-hidden rounded-2xl border border-[#eae7e1] bg-white">
        <div className="flex flex-col gap-3 border-b border-[#f0eeea] p-4 sm:flex-row sm:items-center sm:justify-between">
          <label className="relative block sm:w-80">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9b9189]"
            />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search name, email or phone"
              className="h-10 w-full rounded-xl border border-[#eae7e1] bg-[#fffdfa] pl-10 pr-3 text-sm outline-none focus:border-[#a95f65]"
            />
          </label>
          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            aria-label="Filter customer accounts"
            className="h-10 rounded-xl border border-[#eae7e1] bg-white px-3 text-sm text-[#514541] outline-none focus:border-[#a95f65]"
          >
            <option value="all">All accounts</option>
            <option value="active">Active</option>
            <option value="inactive">Deactivated</option>
          </select>
        </div>
        {loading ? (
          <div className="space-y-3 p-4">
            {[0, 1, 2].map((key) => (
              <Skeleton key={key} className="h-16 w-full rounded-xl" />
            ))}
          </div>
        ) : visibleCustomers.length === 0 ? (
          <div className="px-5 py-14 text-center">
            <Users size={23} className="mx-auto text-[#b7aaa1]" />
            <p className="mt-3 text-sm font-semibold text-[#514541]">
              {customers.length
                ? "No customers match this search."
                : "No customer accounts yet."}
            </p>
            <p className="mt-1 text-xs text-[#918880]">
              New customer signups will appear here.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#f0eeea]">
            {visibleCustomers.map((customer) => (
              <article
                key={customer._id}
                className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#f8ece9] text-sm font-semibold uppercase text-[#a95f65]">
                    {customer.name?.slice(0, 1) || "C"}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#403936]">
                      {customer.name}
                    </p>
                    <p className="truncate text-xs text-[#827770]">
                      {customer.email} · {customer.phone}
                    </p>
                    <p className="mt-1 text-[10px] text-[#a0958e]">
                      Joined {formatDate(customer.createdAt)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3 sm:justify-end">
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${customer.active ? "bg-[#edf5eb] text-[#507248]" : "bg-[#f2efec] text-[#827770]"}`}
                  >
                    {customer.active ? "Active" : "Deactivated"}
                  </span>
                  <button
                    type="button"
                    disabled={busyId === customer._id}
                    onClick={() => updateCustomer(customer)}
                    className={`min-w-24 rounded-full px-3.5 py-2 text-[11px] font-semibold transition disabled:opacity-50 ${customer.active ? "border border-[#ead8d4] text-[#99545a] hover:bg-[#fff5f3]" : "bg-[#a95f65] text-white hover:bg-[#914e55]"}`}
                  >
                    {busyId === customer._id
                      ? "Saving…"
                      : customer.active
                        ? "Deactivate"
                        : "Activate"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function Metric({ icon: Icon, label, value }) {
  return (
    <article className="flex items-center gap-3 rounded-2xl border border-[#eae7e1] bg-white p-4">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#f8ece9] text-[#a95f65]">
        <Icon size={17} />
      </span>
      <div>
        <p className="text-[11px] text-[#918880]">{label}</p>
        <div className="mt-1 text-xl font-semibold">{value}</div>
      </div>
    </article>
  );
}

function formatDate(value) {
  if (!value) return "Date unavailable";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Date unavailable"
    : new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(date);
}
