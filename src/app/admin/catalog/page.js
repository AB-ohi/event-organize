import AdminWorkspace from "@/component/Admin/AdminWorkspace";
import AdminCatalog from "@/component/Admin/AdminCatalog";

export const metadata = { title: "CMS catalog | Wish Admin" };

export default function AdminCatalogPage() {
  return <AdminWorkspace><AdminCatalog /></AdminWorkspace>;
}
