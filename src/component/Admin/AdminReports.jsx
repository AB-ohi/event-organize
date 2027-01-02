"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  ChartNoAxesCombined,
  CircleDollarSign,
  ClipboardList,
  Download,
  TrendingUp,
} from "lucide-react";
import { Skeleton } from "@/component/shared/LoadingSkeleton";

const STATUSES = ["new", "contacted", "quoted", "start", "booked", "closed"];
const money = (amount = 0) =>
  new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
const tones = {
  new: "bg-[#bd8a85]",
  contacted: "bg-[#7b9ab0]",
  quoted: "bg-[#9c83b1]",
  start: "bg-[#a95f65]",
  booked: "bg-[#7d9b72]",
  closed: "bg-[#aaa29a]",
};

export default function AdminReports() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/admin/requests", { cache: "no-store" })
      .then(async (response) => {
        const data = await response.json().catch(() => ({}));
        if (!response.ok)
          throw new Error(
            data?.error?.message || "Could not load report data.",
          );
        if (active) setRequests(data.requests || []);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const stats = useMemo(() => {
    const totalValue = requests.reduce(
      (sum, request) => sum + (Number(request.estimatedTotal) || 0),
      0,
    );
    const booked = requests.filter((request) => request.status === "booked");
    const bookedValue = booked.reduce(
      (sum, request) => sum + (Number(request.estimatedTotal) || 0),
      0,
    );
    const average = requests.length ? totalValue / requests.length : 0;
    const counts = Object.fromEntries(
      STATUSES.map((status) => [
        status,
        requests.filter((request) => (request.status || "new") === status)
          .length,
      ]),
    );
    return { totalValue, bookedValue, average, counts, booked: booked.length };
  }, [requests]);
  const maxCount = Math.max(1, ...Object.values(stats.counts));

  function downloadCsv() {
    const columns = [
      "Couple",
      "Email",
      "Phone",
      "Wedding date",
      "Guests",
      "Budget",
      "Estimate",
      "Status",
    ];
    const rows = requests.map((request) => [
      request.customer?.name,
      request.customer?.email,
      request.customer?.phone,
      request.weddingDate,
      request.guests,
      request.budget,
      request.estimatedTotal,
      request.status || "new",
    ]);
    const escape = (value) => {
      const text = String(value ?? "");
      const safeText = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
      return `"${safeText.replaceAll('"', '""')}"`;
    };
    const csv = [columns, ...rows]
      .map((row) => row.map(escape).join(","))
      .join("\r\n");
    const url = URL.createObjectURL(
      new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "wish-plan-requests.csv";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <div className="animate-enter">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.17em] text-[#a95f65]">
            Insights
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-[38px]">
            Reports
          </h1>
          <p className="mt-2 text-sm text-[#898078]">
            Track request flow and estimated plan value.
          </p>
        </div>
        <button
          type="button"
          onClick={downloadCsv}
          disabled={loading || !requests.length}
          className="inline-flex items-center gap-2 rounded-full border border-[#e7dfd8] bg-white px-4 py-2.5 text-xs font-semibold text-[#625853] transition hover:border-[#bd8a85] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <Download size={14} /> Export CSV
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
      <section className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <ReportMetric
          icon={ClipboardList}
          label="Requests received"
          value={loading ? <Skeleton className="h-8 w-16" /> : requests.length}
          hint="All plan enquiries"
        />
        <ReportMetric
          icon={CircleDollarSign}
          label="Estimated pipeline"
          value={loading ? <Skeleton className="h-7 w-28" /> : money(stats.totalValue)}
          hint="Total estimated value"
        />
        <ReportMetric
          icon={TrendingUp}
          label="Booked value"
          value={loading ? <Skeleton className="h-7 w-28" /> : money(stats.bookedValue)}
          hint={`${stats.booked} booked plans`}
        />
        <ReportMetric
          icon={ChartNoAxesCombined}
          label="Average estimate"
          value={loading ? <Skeleton className="h-7 w-28" /> : money(stats.average)}
          hint="Per plan request"
        />
      </section>
      <div className="mt-5 grid gap-5 xl:grid-cols-[1.2fr_.8fr]">
        <section className="rounded-2xl border border-[#eae7e1] bg-white p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-serif text-xl font-semibold">
                Request pipeline
              </h2>
              <p className="mt-1 text-xs text-[#918880]">
                How enquiries are moving through the workflow.
              </p>
            </div>
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#f8ece9] text-[#a95f65]">
              <ChartNoAxesCombined size={17} />
            </span>
          </div>
          <div className="mt-5 overflow-hidden rounded-xl bg-[#fcfbf9] px-2 pt-3 sm:px-4">
            <svg
              role="img"
              aria-labelledby="pipeline-chart-title pipeline-chart-description"
              viewBox="0 0 620 250"
              className="h-auto w-full"
            >
              <title id="pipeline-chart-title">Plan requests by status</title>
              <desc id="pipeline-chart-description">
                A bar chart showing the number of plan requests in each workflow status.
              </desc>
              {[0, 1, 2, 3].map((line) => {
                const y = 188 - line * 46;
                const label = Math.round((maxCount * line) / 3);
                return (
                  <g key={line}>
                    <line x1="46" x2="606" y1={y} y2={y} stroke="#eeeae5" strokeDasharray="4 5" />
                    <text x="34" y={y + 4} textAnchor="end" fill="#a09890" fontSize="10">{label}</text>
                  </g>
                );
              })}
              {STATUSES.map((status, index) => {
                const count = stats.counts[status];
                const height = loading ? 44 + (index % 3) * 24 : count ? Math.max(7, (count / maxCount) * 138) : 0;
                const x = 70 + index * 90;
                const y = 188 - height;
                return (
                  <g key={status}>
                    <title>{`${status}: ${loading ? "loading" : count} requests`}</title>
                    {count > 0 && !loading && <text x={x + 25} y={y - 9} textAnchor="middle" fill="#655953" fontSize="11" fontWeight="600">{count}</text>}
                    <rect x={x} y={y} width="50" height={height} rx="8" fill={loading ? "#e9e5df" : status === "new" ? "#bd8a85" : status === "contacted" ? "#7b9ab0" : status === "quoted" ? "#9c83b1" : status === "start" ? "#a95f65" : status === "booked" ? "#7d9b72" : "#aaa29a"} />
                    <text x={x + 25} y="213" textAnchor="middle" fill="#756c65" fontSize="10" fontWeight="500">{status}</text>
                    <text x={x + 25} y="230" textAnchor="middle" fill="#a09890" fontSize="9">{requests.length ? `${Math.round((count / requests.length) * 100)}%` : "0%"}</text>
                  </g>
                );
              })}
            </svg>
          </div>
          <div className="mt-7 space-y-5">
            {STATUSES.map((status) => {
              const count = stats.counts[status];
              const width = loading
                ? 0
                : Math.max(count ? 4 : 0, Math.round((count / maxCount) * 100));
              return (
                <div key={status}>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold capitalize text-[#59514c]">
                      {status}
                    </span>
                    <span className="text-xs font-semibold text-[#59514c]">
                      {loading ? <Skeleton className="inline-block h-3 w-6 align-middle" /> : count}
                      <span className="ml-1 font-normal text-[#a09890]">
                        {requests.length
                          ? `(${Math.round((count / requests.length) * 100)}%)`
                          : "(0%)"}
                      </span>
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[#f1efeb]">
                    <div
                      className={`h-full rounded-full transition-[width] duration-500 ${tones[status]}`}
                      style={{ width: `${width}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-6 border-t border-[#f0eeea] pt-4 text-[11px] text-[#948b83]">
            Status counts update from your current plan requests.
          </p>
        </section>
        <section className="rounded-2xl border border-[#eae7e1] bg-white p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#eef3ec] text-[#6c8b62]">
              <CircleDollarSign size={17} />
            </span>
            <div>
              <h2 className="font-serif text-xl font-semibold">
                Value summary
              </h2>
              <p className="mt-1 text-xs text-[#918880]">
                Estimated amounts from submitted plans.
              </p>
            </div>
          </div>
          <div className="mt-5 rounded-xl bg-[#faf9f7] p-4">
            <p className="text-[10px] font-bold uppercase tracking-[.14em] text-[#9a9088]">
              All requests
            </p>
            <p className="mt-2 font-serif text-2xl font-semibold">
              {loading ? <Skeleton className="mt-2 h-7 w-28" /> : money(stats.totalValue)}
            </p>
            <div className="mt-3 flex items-center gap-1.5 text-[11px] text-[#837970]">
              <ArrowUpRight size={14} className="text-[#6c8b62]" />
              {requests.length} plan estimates in pipeline
            </div>
          </div>
          <div className="mt-3 rounded-xl border border-[#efede8] p-4">
            <p className="text-[10px] font-bold uppercase tracking-[.14em] text-[#9a9088]">
              Booked plans
            </p>
            <p className="mt-2 font-serif text-2xl font-semibold">
              {loading ? <Skeleton className="mt-2 h-7 w-28" /> : money(stats.bookedValue)}
            </p>
            <div className="mt-3 flex items-center gap-1.5 text-[11px] text-[#837970]">
              <ArrowDownRight size={14} className="text-[#a95f65]" />
              {stats.booked} requests marked booked
            </div>
          </div>
          <p className="mt-4 text-[10px] leading-5 text-[#a09890]">
            Values are based on estimates entered with each request and are for
            planning reference.
          </p>
        </section>
      </div>
    </div>
  );
}

function ReportMetric({ icon: Icon, label, value, hint }) {
  return (
    <article className="rounded-2xl border border-[#eae7e1] bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-[#898078]">{label}</p>
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#f8ece9] text-[#a95f65]">
          <Icon size={16} />
        </span>
      </div>
      <div className="mt-4 font-serif text-[26px] font-semibold tracking-tight">{value}</div>
      <p className="mt-2 text-[10px] text-[#9b938c]">{hint}</p>
    </article>
  );
}
