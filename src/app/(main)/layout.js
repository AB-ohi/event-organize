import Navbar from "@/component/shared/navbar/navbar";
import SiteFooter from "@/Component/shared/SiteFooter";

export default function MainLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <SiteFooter />
    </>
  );
}
