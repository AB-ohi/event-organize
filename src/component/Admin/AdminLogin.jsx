"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Heart, LockKeyhole } from "lucide-react";

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const response = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data?.error?.message || "Login failed. Try again.");
      router.replace("/admin");
    } catch (requestError) {
      setError(requestError.message || "Could not connect to the Wish API.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fbf8f5] px-4 py-12 text-[#342725]">
      <section className="w-full max-w-md rounded-[1.8rem] border border-[#eee5df] bg-white p-7 shadow-[0_24px_90px_-45px_rgba(52,39,37,.28)] sm:p-10">
        <div className="mb-8 flex items-center gap-3"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f8efeb] text-[#a95f65]"><Heart size={21} /></span><div><p className="font-serif text-2xl font-semibold">wish<span className="text-[#bd7779]">.</span></p><p className="text-xs text-[#8a7d77]">Team workspace</p></div></div>
        <p className="text-xs font-bold uppercase tracking-[.18em] text-[#a95f65]">Welcome back</p>
        <h1 className="mt-2 font-serif text-3xl">Sign in to manage plans</h1>
        <p className="mt-2 text-sm leading-6 text-[#8a7d77]">Use the team account created for you by a Wish administrator.</p>
        <form className="mt-7 space-y-4" onSubmit={handleSubmit}>
          <label className="block text-sm font-semibold text-[#514541]">Email<input required type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 w-full rounded-xl border border-[#e8dcd5] bg-[#fffdfa] px-4 py-3 font-normal outline-none focus:border-[#a95f65] focus:ring-4 focus:ring-[#a95f65]/10" /></label>
          <label className="block text-sm font-semibold text-[#514541]">Password<input required type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 w-full rounded-xl border border-[#e8dcd5] bg-[#fffdfa] px-4 py-3 font-normal outline-none focus:border-[#a95f65] focus:ring-4 focus:ring-[#a95f65]/10" /></label>
          {error && <p role="alert" className="rounded-xl border border-[#f1c8c5] bg-[#fff4f2] px-4 py-3 text-sm text-[#963d3d]">{error}</p>}
          <button disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-full bg-[#a95f65] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#914e55] disabled:cursor-wait disabled:opacity-60">{busy ? "Signing in…" : <>Sign in <ArrowRight size={16} /></>}</button>
        </form>
        <p className="mt-5 flex items-center justify-center gap-2 text-xs text-[#9a8d86]"><LockKeyhole size={13} /> Authorized Wish team members only</p>
      </section>
    </main>
  );
}
