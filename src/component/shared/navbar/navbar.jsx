"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight, Menu, Moon, Sun, X } from "lucide-react";
import logo from "../../../../public/home/commonImg/logo.png";

const navItems = [
  { name: "Planner", target: "planner" },
  { name: "Services", target: "services" },
  { name: "Venues", target: "venue" },
  { name: "Dresses", target: "dresses" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("wish-theme");
    const nextIsDark = savedTheme === "dark";
    document.documentElement.dataset.theme = nextIsDark ? "dark" : "light";
    const frame = window.requestAnimationFrame(() => setIsDark(nextIsDark));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const toggleTheme = () => {
    const nextIsDark = !isDark;
    setIsDark(nextIsDark);
    document.documentElement.dataset.theme = nextIsDark ? "dark" : "light";
    window.localStorage.setItem("wish-theme", nextIsDark ? "dark" : "light");
  };

  const goToSection = (target) => {
    setIsOpen(false);
    const section = document.getElementById(target);
    if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
    else router.push(`/#${target}`);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/70 bg-[#fbf8f5] px-4 py-2.5 shadow-[0_8px_30px_-20px_rgba(52,39,37,.35)] backdrop-blur-xl sm:px-6">
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top" className="flex items-center gap-2.5">
          <Image className="h-10 w-10 rounded-xl object-cover" src={logo} alt="Wish wedding planner" priority />
          <span className="font-serif text-xl font-semibold tracking-wide text-[#342725]">wish<span className="text-[#bd7779]">.</span></span>
        </button>
        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => <button key={item.target} type="button" onClick={() => goToSection(item.target)} className="text-sm font-medium text-[#655953] transition hover:text-[#a95f65]">{item.name}</button>)}
        </div>
        <div className="flex items-center gap-2.5">
          <button type="button" role="switch" aria-checked={isDark} aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"} onClick={toggleTheme} className={`relative inline-flex h-10 w-[68px] items-center rounded-full border p-1 transition-colors ${isDark ? "border-[#51413d] bg-[#342725]" : "border-[#eadbd4] bg-[#f8efeb]"}`}>
            <span className={`theme-toggle-thumb absolute left-1 flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#a95f65] shadow-sm transition-transform duration-200 ${isDark ? "translate-x-7" : "translate-x-0"}`}>{isDark ? <Moon size={16} /> : <Sun size={16} />}</span>
            <span className="sr-only">{isDark ? "Dark mode on" : "Light mode on"}</span>
          </button>
          <div className="hidden md:block"><button type="button" onClick={() => goToSection("contact")} className="inline-flex items-center gap-2 rounded-full bg-[#a95f65] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#914e55]">Let’s talk <ArrowRight size={15} /></button></div>
          <button type="button" onClick={() => setIsOpen((open) => !open)} aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen} className="rounded-xl p-2 text-[#a95f65] md:hidden">{isOpen ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
        {isOpen && <div className="absolute left-3 right-3 top-[calc(100%+8px)] rounded-2xl border border-[#f0e4dd] bg-[#fffdfa] p-3 shadow-xl md:hidden">{navItems.map((item) => <button key={item.target} type="button" onClick={() => goToSection(item.target)} className="block w-full rounded-xl px-4 py-3 text-left text-sm font-medium text-[#514541] hover:bg-[#fbf3ef]">{item.name}</button>)}<button type="button" onClick={() => goToSection("contact")} className="mt-1 w-full rounded-xl bg-[#a95f65] px-4 py-3 text-left text-sm font-semibold text-white">Let’s talk</button></div>}
      </nav>
    </header>
  );
}
