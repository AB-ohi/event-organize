import AdminWorkspace from "@/component/Admin/AdminWorkspace";
import AdminOverview from "@/component/Admin/AdminOverview";

export const metadata = { title: "Admin dashboard | Wish" };

export default function AdminPage() {
  return <AdminWorkspace><AdminOverview /></AdminWorkspace>;
}
