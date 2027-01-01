"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, CircleUserRound, Menu, Moon, Settings2, Sun, X } from "lucide-react";
import logo from "../../../../public/home/commonImg/logo.png";
import { useLocale } from "@/component/shared/locale-context";

const navItems = [
  { name: "Planner", target: "planner" },
  { name: "Services", target: "services" },
  { name: "Venues", target: "venue" },
  { name: "Dresses", target: "dresses" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [themeReady, setThemeReady] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [customer, setCustomer] = useState(null);
  const { locale, setLocale, t } = useLocale();
  const router = useRouter();

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("wish-theme");
    const nextIsDark = savedTheme === "dark";
    document.documentElement.dataset.theme = nextIsDark ? "dark" : "light";
    const frame = window.requestAnimationFrame(() => {
      setIsDark(nextIsDark);
      setThemeReady(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!themeReady) return;
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    window.localStorage.setItem("wish-theme", isDark ? "dark" : "light");
  }, [isDark, themeReady]);

  useEffect(() => {
    let active = true;
    fetch("/api/customer/session", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (active) setCustomer(data?.customer ?? null);
      })
      .catch(() => {
        if (active) setCustomer(null);
      });
    return () => {
      active = false;
    };
  }, []);

  const selectTheme = (nextIsDark) => {
    setIsDark(nextIsDark);
  };

  const selectLocale = (nextLocale) => {
    setLocale(nextLocale);
    setIsSettingsOpen(false);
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
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="flex items-center gap-2.5"
        >
          <Image
            className="h-10 w-10 rounded-xl object-cover"
            src={logo}
            alt="Wish wedding planner"
            priority
          />
          <span className="font-serif text-xl font-semibold tracking-wide text-[#342725]">
            wish<span className="text-[#bd7779]">.</span>
          </span>
        </button>
        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <button
              key={item.target}
              type="button"
              onClick={() => goToSection(item.target)}
              className="text-sm font-medium text-[#655953] transition hover:text-[#a95f65]"
            >
              {t(item.name)}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <Link
            href={customer ? "/dashboard" : "/login"}
            aria-label={customer ? "Open your account" : "Log in"}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#ddc9c2] bg-white px-2.5 py-2 text-[11px] font-semibold text-[#88555a] transition hover:border-[#a95f65] hover:bg-[#fffaf8] sm:px-3.5 sm:text-xs"
          >
            <CircleUserRound size={16} />{" "}
            {customer ? (
              <span className="hidden sm:inline">{t("My account")}</span>
            ) : (
              <span>{t("Log in")}</span>
            )}
          </Link>
          <button type="button" aria-haspopup="menu" aria-expanded={isSettingsOpen} aria-label={t("Preferences")} onClick={() => setIsSettingsOpen((open) => !open)} className={`inline-flex h-9 items-center gap-2 rounded-full border px-3 text-xs font-semibold transition sm:h-10 ${isSettingsOpen ? "border-[#bd7779] bg-[#f8efeb] text-[#a95f65]" : "border-[#eadbd4] bg-white text-[#655953] hover:border-[#bd7779]"}`}><Settings2 size={16} /><span className="hidden sm:inline">{t("Preferences")}</span></button>
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="rounded-xl p-2 text-[#a95f65] md:hidden"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {isSettingsOpen && <div role="menu" className="absolute right-3 top-[calc(100%+8px)] z-20 w-64 rounded-2xl border border-[#eee1da] bg-[#fffdfa] p-4 shadow-xl sm:right-6"><p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#a0958d]">{t("Appearance")}</p><div className="mt-2 grid grid-cols-2 gap-2">{[{ label: "Light", dark: false, icon: Sun }, { label: "Dark", dark: true, icon: Moon }].map(({ label, dark, icon: Icon }) => <button key={label} type="button" role="menuitemradio" aria-checked={isDark === dark} onClick={() => selectTheme(dark)} className={`flex min-h-10 items-center justify-center gap-2 rounded-xl border text-xs font-semibold transition ${isDark === dark ? "border-[#c88c89] bg-[#f8efeb] text-[#96585c]" : "border-[#eee7e1] text-[#766a63] hover:bg-[#faf7f4]"}`}><Icon size={15} />{t(label)}{isDark === dark && <Check size={13} />}</button>)}</div><div className="my-4 h-px bg-[#f0e9e4]" /><p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#a0958d]">{t("Language")}</p><div className="mt-2 grid grid-cols-2 gap-2">{[{ code: "en", label: "English" }, { code: "bn", label: "Bangla" }].map(({ code, label }) => <button key={code} type="button" role="menuitemradio" aria-checked={locale === code} onClick={() => selectLocale(code)} className={`flex min-h-10 items-center justify-center gap-2 rounded-xl border text-xs font-semibold transition ${locale === code ? "border-[#c88c89] bg-[#f8efeb] text-[#96585c]" : "border-[#eee7e1] text-[#766a63] hover:bg-[#faf7f4]"}`}>{t(label)}{locale === code && <Check size={13} />}</button>)}</div></div>}
        {isOpen && (
          <div className="absolute left-3 right-3 top-[calc(100%+8px)] rounded-2xl border border-[#f0e4dd] bg-[#fffdfa] p-3 shadow-xl md:hidden">
            {navItems.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => goToSection(item.target)}
                className="block w-full rounded-xl px-4 py-3 text-left text-sm font-medium text-[#514541] hover:bg-[#fbf3ef]"
              >
                {t(item.name)}
              </button>
            ))}

          </div>
        )}
      </nav>
    </header>
  );
}
