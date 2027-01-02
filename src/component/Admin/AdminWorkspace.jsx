"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BarChart3, CalendarDays, ChevronRight, Heart, Home, LayoutDashboard, Layers3, LogOut, Menu, ShieldCheck, Users, X } from "lucide-react";
import { AdminLoadingSkeleton } from "@/component/shared/LoadingSkeleton";

const navItems = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/admin/requests", label: "Plan requests", icon: CalendarDays },
  { href: "/admin/reports", label: "Reports", icon: BarChart3 },
  { href: "/admin/catalog", label: "CMS catalog", icon: Layers3, adminOnly: true },
  { href: "/admin/users", label: "Team members", icon: Users, adminOnly: true },
  { href: "/admin/customers", label: "Customers", icon: Heart, adminOnly: true },
];

export default function AdminWorkspace({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/session", { cache: "no-store" })
      .then(async (response) => {
        const data = await response.json().catch(() => ({}));
        if (response.status === 401) {
          router.replace("/admin/login");
          return;
        }
        if (!response.ok) throw new Error(data?.error?.message || "Could not verify your session.");
        if (active) setAdmin(data.admin);
      })
      .catch(() => router.replace("/admin/login"))
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [router]);

  async function logout() {
    await fetch("/api/admin/session", { method: "DELETE" });
    router.replace("/admin/login");
  }

  const current = navItems.find((item) => item.exact ? pathname === item.href : pathname.startsWith(item.href));
  const title = current?.label || "Workspace";

  if (loading || !admin) return <AdminLoadingSkeleton />;

  const sidebar = <>
    <div className="flex h-[76px] shrink-0 items-center gap-3 border-b border-white/10 px-6"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#bb7c78] text-white"><Heart size={19} fill="currentColor" /></span><div><p className="font-serif text-[21px] font-semibold tracking-tight text-white">wish<span className="text-[#dfb5a9]">.</span></p><p className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#b8aead]">Admin workspace</p></div></div>
    <div className="admin-sidebar-scroll min-h-0 flex-1 overflow-y-auto px-4 pb-4 pt-6"><Link href="/" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium text-[#c6bfba] transition hover:bg-white/10 hover:text-white"><Home size={17} className="text-[#a79d98]" />Home website</Link><p className="mt-6 px-3 text-[10px] font-bold uppercase tracking-[.18em] text-[#8f8986]">Workspace</p><nav aria-label="Admin navigation" className="mt-3 space-y-1">{navItems.filter((item) => !item.adminOnly || admin.role === "admin").map((item) => { const Icon = item.icon; const selected = item.exact ? pathname === item.href : pathname.startsWith(item.href); return <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)} aria-current={selected ? "page" : undefined} className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium transition ${selected ? "bg-white text-[#302725] shadow-sm" : "text-[#c6bfba] hover:bg-white/10 hover:text-white"}`}><Icon size={17} className={selected ? "text-[#a95f65]" : "text-[#a79d98]"} />{item.label}{selected && <ChevronRight size={15} className="ml-auto text-[#a95f65]" />}</Link>; })}</nav></div>
    <div className="mt-auto shrink-0 p-4"><div className="rounded-2xl border border-white/10 bg-white/[.045] p-4"><div className="flex items-center gap-2 text-xs font-semibold text-white"><ShieldCheck size={15} className="text-[#dfb5a9]" />Secure workspace</div><p className="mt-2 text-[11px] leading-5 text-[#aaa19c]">Team access and plan activity in one place.</p></div><button type="button" onClick={logout} className="mt-3 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium text-[#c6bfba] transition hover:bg-white/10 hover:text-white"><LogOut size={17} />Sign out</button></div>
  </>;

  return <div className="min-h-screen bg-[#f7f6f3] text-[#302b29] lg:flex">
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[254px] flex-col bg-[#292321] lg:flex">{sidebar}</aside>
    <div className="sticky top-0 z-30 flex h-[64px] items-center justify-between border-b border-[#eae7e1] bg-white/95 px-4 backdrop-blur lg:hidden"><button aria-label="Open navigation" onClick={() => setMenuOpen(true)} className="grid h-10 w-10 place-items-center rounded-xl border border-[#ece8e3] text-[#514541]"><Menu size={19} /></button><div className="flex items-center gap-2 font-serif text-lg font-semibold">wish<span className="text-[#bd7779]">.</span><span className="font-sans text-xs font-medium text-[#8a7d77]">{title}</span></div><button aria-label="Sign out" onClick={logout} className="grid h-10 w-10 place-items-center rounded-xl border border-[#ece8e3] text-[#766b66]"><LogOut size={17} /></button></div>
    {menuOpen && <div className="fixed inset-0 z-50 bg-[#211c1b]/50 lg:hidden" onClick={() => setMenuOpen(false)}><aside className="flex h-full w-[min(300px,84vw)] flex-col bg-[#292321] shadow-2xl" onClick={(event) => event.stopPropagation()}>{sidebar}<button aria-label="Close navigation" onClick={() => setMenuOpen(false)} className="absolute left-[min(310px,86vw)] top-4 grid h-10 w-10 place-items-center rounded-full bg-white text-[#302b29]"><X size={18} /></button></aside></div>}
    <div className="min-w-0 flex-1 lg:ml-[254px]"><header className="hidden h-[76px] items-center justify-between border-b border-[#eae7e1] bg-white px-8 xl:px-11 lg:flex"><div><p className="text-[11px] font-semibold uppercase tracking-[.16em] text-[#a0958e]">Wish operations</p><p className="mt-1 text-sm font-semibold text-[#403936]">{title}</p></div><div className="flex items-center gap-3"><div className="grid h-9 w-9 place-items-center rounded-full bg-[#f0e4df] text-xs font-bold uppercase text-[#96595d]">{admin.email?.slice(0, 1) || "W"}</div><div className="max-w-[220px]"><p className="truncate text-xs font-semibold text-[#403936]">{admin.email}</p><p className="mt-0.5 text-[10px] capitalize text-[#928780]">{admin.role} account</p></div></div></header><main className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 xl:px-11">{children}</main></div>
  </div>;
}
