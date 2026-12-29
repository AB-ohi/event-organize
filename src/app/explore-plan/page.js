import ExplorePlan from "@/Page/ExplorePlan/ExplorePlan";

export default async function ExplorePlanPage({ searchParams }) {
  const params = await searchParams;
  const budget = Number(params.budget);
  const guests = Number(params.guests);

  return (
    <ExplorePlan
      initialBudget={Number.isFinite(budget) && budget > 0 ? budget : 800000}
      initialGuests={Number.isFinite(guests) && guests > 0 ? guests : 250}
      initialDate={typeof params.date === "string" ? params.date : ""}
      initialDone={typeof params.done === "string" ? params.done : "0000"}
      initialSelected={typeof params.selected === "string" ? params.selected : ""}
    />
  );
}
