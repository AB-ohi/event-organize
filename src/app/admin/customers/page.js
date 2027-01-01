import AdminWorkspace from "@/component/Admin/AdminWorkspace";
import AdminCustomers from "@/component/Admin/AdminCustomers";

export const metadata = { title: "Customers | Wish Admin" };

export default function AdminCustomersPage() {
  return <AdminWorkspace><AdminCustomers /></AdminWorkspace>;
}
