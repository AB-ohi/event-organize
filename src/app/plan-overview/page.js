import PlanOverview from "@/Page/PlanOverview/PlanOverview";
import { redirect } from "next/navigation";

export default async function PlanOverviewPage({ searchParams }) {
  const params = await searchParams;
  const date = typeof params.date === "string" ? params.date : "";
  const parsedDate = /^\d{4}-\d{2}-\d{2}$/.test(date) ? new Date(`${date}T00:00:00.000Z`) : null;
  if (!parsedDate || Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== date) {
    const query = new URLSearchParams();
    for (const key of ["budget", "guests", "done", "selected"]) {
      if (typeof params[key] === "string" && params[key]) query.set(key, params[key]);
    }
    const suffix = query.size ? `?${query.toString()}` : "";
    redirect(`/explore-plan${suffix}`);
  }
  const budget = Number(params.budget);
  const guests = Number(params.guests);

  return (
    <PlanOverview
      budget={Number.isFinite(budget) && budget > 0 ? budget : 800000}
      guests={Number.isFinite(guests) && guests > 0 ? guests : 250}
      date={date}
      done={typeof params.done === "string" ? params.done : "0000"}
      selectedIds={typeof params.selected === "string" ? params.selected.split(",").filter(Boolean) : []}
    />
  );
}
