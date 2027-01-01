import Navbar from "@/component/shared/navbar/navbar";
import SiteFooter from "@/component/shared/SiteFooter";

export default function MainLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <SiteFooter />
    </>
  );
}
