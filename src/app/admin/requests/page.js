import AdminWorkspace from "@/component/Admin/AdminWorkspace";
import AdminRequests from "@/component/Admin/AdminRequests";

export const metadata = { title: "Plan requests | Wish Admin" };

export default function AdminRequestsPage() {
  return <AdminWorkspace><AdminRequests /></AdminWorkspace>;
}
