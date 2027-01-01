"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import logo from "../../../public/home/commonImg/logo.png";
import { useLocale } from "@/component/shared/locale-context";

export default function CustomerLogin() {
  const { t } = useLocale();
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event) {
    event.preventDefault(); setError(""); setLoading(true);
    try {
      const response = await fetch("/api/customer/session", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(t("Could not sign in. Check your email and password."));
      router.replace("/dashboard");
    } catch (loginError) { setError(loginError.message || "Could not sign in. Please try again."); }
    finally { setLoading(false); }
  }

  return <main className="grid min-h-screen place-items-center bg-[#fbf8f5] px-4 py-12"><section className="w-full max-w-md rounded-[1.6rem] border border-[#eadbd4] bg-white p-6 shadow-xl shadow-[#694c3f]/5 sm:p-8"><Link href="/" className="mx-auto flex w-fit items-center gap-2"><Image src={logo} alt="Wish" className="h-11 w-11 rounded-xl object-cover" /><span className="font-serif text-2xl font-semibold text-[#342725]">wish<span className="text-[#bd7779]">.</span></span></Link><div className="mt-7 text-center"><p className="text-xs font-bold uppercase tracking-[.18em] text-[#a95f65]">{t("Your account")}</p><h1 className="mt-2 font-serif text-3xl text-[#342725]">{t("Welcome back")}</h1><p className="mt-2 text-sm leading-6 text-[#83766f]">{t("Sign in to follow your wedding plan and its latest status.")}</p></div>{error && <p role="alert" className="mt-5 rounded-xl border border-[#f1c8c5] bg-[#fff4f2] px-4 py-3 text-sm text-[#963d3d]">{error}</p>}<form onSubmit={submit} className="mt-6 space-y-4"><label className="block text-xs font-semibold text-[#514541]">{t("Email address")}<span className="relative mt-2 block"><Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#a0958d]" /><input required type="email" autoComplete="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} className="h-11 w-full rounded-xl border border-[#e8dcd5] pl-10 pr-3.5 text-sm font-normal outline-none focus:border-[#a95f65]" placeholder="you@example.com" /></span></label><label className="block text-xs font-semibold text-[#514541]">{t("Password")}<span className="relative mt-2 block"><LockKeyhole size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#a0958d]" /><input required type={showPassword ? "text" : "password"} autoComplete="current-password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} className="h-11 w-full rounded-xl border border-[#e8dcd5] pl-10 pr-11 text-sm font-normal outline-none focus:border-[#a95f65]" placeholder={t("Enter your password")} /><button type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((shown) => !shown)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8f817a]">{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></span></label><button type="submit" disabled={loading} className="mt-2 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-[#a95f65] px-5 text-sm font-semibold text-white transition hover:bg-[#914e55] disabled:opacity-60">{loading ? t("Signing in…") : t("Sign in")}</button></form><p className="mt-5 text-center text-sm text-[#83766f]">{t("New to Wish?")} <Link href="/register" className="font-semibold text-[#a95f65] hover:underline">{t("Create an account")}</Link></p></section></main>;
}
