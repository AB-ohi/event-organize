import ServiceDetail from "@/Page/ServiceDetail/ServiceDetail";

export default async function ServicePage({ params }) {
  const { slug } = await params;
  return <ServiceDetail slug={slug} />;
}
