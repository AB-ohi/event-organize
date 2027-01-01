import CustomerRegister from "@/component/Plan/CustomerRegister";

export const metadata = { title: "Create your Wish account" };

export default async function RegisterPage({ searchParams }) {
  const query = await searchParams;
  return <CustomerRegister planToken={typeof query.planToken === "string" ? query.planToken : ""} initialEmail={typeof query.email === "string" ? query.email : ""} />;
}
