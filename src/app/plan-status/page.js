import PlanStatusLookup from "@/component/Plan/PlanStatusLookup";

export const metadata = { title: "Find your Wish plan" };

export default async function PlanStatusPage({ searchParams }) {
  const query = await searchParams;
  const token = typeof query.token === "string" ? query.token : "";
  return <PlanStatusLookup initialToken={token} />;
}
