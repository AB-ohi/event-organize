import PlanOverview from "@/Page/PlanOverview/PlanOverview";

export default async function PlanOverviewPage({ searchParams }) {
  const params = await searchParams;
  const budget = Number(params.budget);
  const guests = Number(params.guests);

  return (
    <PlanOverview
      budget={Number.isFinite(budget) && budget > 0 ? budget : 800000}
      guests={Number.isFinite(guests) && guests > 0 ? guests : 250}
      date={typeof params.date === "string" ? params.date : ""}
      done={typeof params.done === "string" ? params.done : "0000"}
      selectedIds={typeof params.selected === "string" ? params.selected.split(",").filter(Boolean) : []}
    />
  );
}
