import AdminWorkspace from "@/component/Admin/AdminWorkspace";
import AdminUsers from "@/component/Admin/AdminUsers";

export const metadata = { title: "Team members | Wish Admin" };

export default function AdminUsersPage() {
  return <AdminWorkspace><AdminUsers /></AdminWorkspace>;
}
