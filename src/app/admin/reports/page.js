import AdminWorkspace from "@/component/Admin/AdminWorkspace";
import AdminReports from "@/component/Admin/AdminReports";

export const metadata = { title: "Reports | Wish Admin" };

export default function AdminReportsPage() {
  return <AdminWorkspace><AdminReports /></AdminWorkspace>;
}
