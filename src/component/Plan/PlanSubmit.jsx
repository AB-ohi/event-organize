"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AlertCircle, ArrowLeft, ArrowRight, Check, CheckCircle2, Copy, LoaderCircle, MailCheck, MessageCircle, Send, UserRoundPlus, X } from "lucide-react";
import { getItemPrice } from "@/data/planCatalog";
import { useLocale } from "@/component/shared/locale-context";
import TurnstileWidget from "@/component/shared/TurnstileWidget";

const money = (amount) => `৳${Math.round(amount).toLocaleString("en-BD")}`;

export default function PlanSubmit({ weddingDate, guests, budget, selectedItems, open, onClose }) {
  const { t } = useLocale();
  const [form, setForm] = useState({ name: "", email: "", phone: "", eventLocation: "", notes: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(null);
  const [copied, setCopied] = useState(false);
  const [customer, setCustomer] = useState(null);
  const [planLinkedToAccount, setPlanLinkedToAccount] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [verificationId, setVerificationId] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [codeSent, setCodeSent] = useState(false);
  const [emailVerified, setEmailVerified] = useState(false);
  const [sendingCode, setSendingCode] = useState(false);
  const [checkingCode, setCheckingCode] = useState(false);
  const total = useMemo(() => selectedItems.reduce((sum, item) => sum + getItemPrice(item, guests), 0), [selectedItems, guests]);
  const handleTurnstileToken = useCallback((token) => setTurnstileToken(token), []);

  useEffect(() => {
    if (!open) return undefined;
    let active = true;
    fetch("/api/customer/session", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) return;
        const data = await response.json().catch(() => ({}));
        if (!active || !data.customer) return;
        setCustomer(data.customer);
        setForm((current) => ({
          ...current,
          name: current.name || data.customer.name || "",
          email: current.email || data.customer.email || "",
          phone: current.phone || data.customer.phone || "",
        }));
      })
      .catch(() => {});
    return () => { active = false; };
  }, [open]);
  const whatsappNumber = process.env.NEXT_PUBLIC_WISH_WHATSAPP || "";
  const whatsappMessage = success ? [
    "Hi Wish, I submitted my wedding plan.",
    `Plan token: ${success.planToken}`,
    `Wedding date: ${weddingDate}`,
    `Guests: ${guests}`,
    `Estimated total: ${money(success.estimatedTotal)}`,
  ].join("\n") : "";
  const whatsappHref = whatsappNumber ? `https://wa.me/${whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(whatsappMessage)}` : `https://wa.me/?text=${encodeURIComponent(whatsappMessage)}`;

  async function submitPlan(event) {
    event.preventDefault();
    setError("");
    if (!emailVerified || !verificationId) {
      setError(t("Verify your email address before submitting the plan."));
      return;
    }
    if (!weddingDate) {
      setError(t("Choose your wedding date in the plan details above before submitting."));
      document.getElementById("explore-wedding-date")?.focus();
      return;
    }
    if (!selectedItems.length) {
      setError(t("Add at least one venue or service to your plan before submitting."));
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/plan-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: { name: form.name, email: form.email, phone: form.phone },
          emailVerificationId: verificationId,
          eventLocation: form.eventLocation,
          weddingDate,
          guests,
          budget,
          items: selectedItems.map((item) => ({
            itemId: item.id,
            name: item.name,
            estimatedPrice: getItemPrice(item, guests),
            pricePeriod: item.perGuest ? "perGuest" : item.perDay ? "day" : "once",
          })),
          notes: form.notes,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (data?.error?.code === "EMAIL_NOT_VERIFIED") {
          setEmailVerified(false);
          setVerificationId("");
          setCodeSent(false);
          setOtpCode("");
        }
        throw new Error(data?.error?.message || "Could not submit your plan. Please try again.");
      }

      let signedInCustomer = null;
      let linkedToAccount = false;
      try {
        const sessionResponse = await fetch("/api/customer/session", { cache: "no-store" });
        const sessionData = await sessionResponse.json().catch(() => ({}));
        if (sessionResponse.ok && sessionData.customer) {
          signedInCustomer = sessionData.customer;
          if (sessionData.customer.email?.toLowerCase() === form.email.trim().toLowerCase()) {
            const linkResponse = await fetch("/api/customer/plans/link", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ planToken: data.request.planToken }),
            });
            linkedToAccount = linkResponse.ok;
          }
        }
      } catch {
        // The submitted plan remains successful even if account linking is unavailable.
      }
      setCustomer(signedInCustomer);
      setPlanLinkedToAccount(linkedToAccount);
      setSuccess(data.request);
    } catch (submitError) {
      setError(submitError.message || "Could not submit your plan. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function sendEmailCode() {
    setError("");
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      setError(t("Enter a valid email address before requesting a code."));
      return;
    }
    if (!turnstileToken) {
      setError(t("Complete the bot check before requesting a code."));
      return;
    }

    const token = turnstileToken;
    setSendingCode(true);
    setTurnstileToken("");
    setTurnstileResetKey((current) => current + 1);
    try {
      const response = await fetch("/api/plan-verification/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email.trim(), turnstileToken: token }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data?.error?.message || "Could not send the verification code.");
      setVerificationId(data.verificationId || "");
      setCodeSent(true);
      setEmailVerified(false);
      setOtpCode("");
    } catch (requestError) {
      setError(requestError.message || "Could not send the verification code.");
    } finally {
      setSendingCode(false);
    }
  }

  async function verifyEmailCode() {
    setError("");
    if (!verificationId || !/^\d{6}$/.test(otpCode)) {
      setError(t("Enter the six-digit code from your email."));
      return;
    }
    setCheckingCode(true);
    try {
      const response = await fetch("/api/plan-verification/email/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email.trim(), verificationId, code: otpCode }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data?.error?.message || "That code could not be verified.");
      setEmailVerified(true);
      setError("");
    } catch (requestError) {
      setError(requestError.message || "That code could not be verified.");
    } finally {
      setCheckingCode(false);
    }
  }

  function updateEmail(email) {
    setForm((current) => ({ ...current, email }));
    setVerificationId("");
    setOtpCode("");
    setCodeSent(false);
    setEmailVerified(false);
    setTurnstileToken("");
    setError("");
    setTurnstileResetKey((current) => current + 1);
  }

  async function copyToken() {
    if (!success?.planToken) return;
    try {
      await navigator.clipboard.writeText(success.planToken);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setError(t("Copy was unavailable. Select the token and copy it manually."));
    }
  }

  return (
    <>
      {open && <div className="fixed inset-0 z-[90] grid place-items-center overflow-y-auto bg-[#211916]/55 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget && !submitting) onClose(); }}>
      <section id="submit-plan" role="dialog" aria-modal="true" aria-labelledby="submit-plan-title" className="my-4 max-h-[calc(100dvh-2rem)] w-full max-w-3xl overflow-y-auto rounded-[1.5rem] border border-[#eadbd4] bg-white p-5 shadow-2xl sm:p-7">
        <div className="flex items-start justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-[#a95f65]">{t("Ready when you are")}</p>
          <h2 id="submit-plan-title" className="mt-2 font-serif text-2xl text-[#342725] sm:text-3xl">{t("Send your plan to Wish")}</h2>
          <p className="mt-2 text-sm leading-6 text-[#83766f]">{t("We’ll review your choices and contact you about availability and next steps.")}</p>
        </div>
        <button type="button" onClick={onClose} aria-label={t("Close plan form")} disabled={submitting} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#eee5df] text-[#766b66] transition hover:bg-[#fbf8f5] disabled:opacity-50"><X size={17} /></button>
        </div>

        {!selectedItems.length ? <div role="status" className="mt-5 rounded-2xl border border-[#f0d8ca] bg-[#fff8f2] p-4 sm:p-5">
          <div className="flex items-start gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#f8e7dc] text-[#a95f65]"><AlertCircle size={20} /></span><div><h3 className="text-sm font-bold text-[#51413d]">{t("Add a service to your plan before submitting")}</h3><p className="mt-1 text-xs leading-5 text-[#806f67]">{t("Go back to Explore Plan and choose at least one service, such as a venue, food or catering, decor, dress or beauty, or photography. Then return to Overview to submit your plan.")}</p></div></div>
          <a href={`/explore-plan?date=${encodeURIComponent(weddingDate || "")}&guests=${encodeURIComponent(guests)}&budget=${encodeURIComponent(budget)}`} className="mt-4 inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-[#a95f65] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#914e55]"><ArrowLeft size={14} /> {t("Choose services")}</a>
        </div> : <div role="status" className="mt-5 flex items-start gap-3 rounded-2xl border border-[#d8e7d5] bg-[#f3f8f1] p-4 sm:p-5">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-[#52825b]"><CheckCircle2 size={20} /></span><div><h3 className="text-sm font-bold text-[#3e6244]">{selectedItems.length} {t(selectedItems.length === 1 ? "service" : "services")} {t("added to your plan")}</h3><p className="mt-1 text-xs leading-5 text-[#687d68]">{t("Fill in your name, email, phone number, and wedding city or area below, then select Submit my plan. All fields marked with an asterisk (*) are required.")}</p></div>
        </div>}

        {!weddingDate && <p role="alert" className="mt-3 rounded-xl border border-[#f1dfb7] bg-[#fffaf0] px-4 py-3 text-xs leading-5 text-[#806b3e]">{t("A wedding date is required. Return to Explore Plan, choose a date, and open Overview again.")}</p>}

        <div className="mt-5 grid gap-3 rounded-2xl bg-[#fbf8f5] p-4 text-xs sm:grid-cols-3">
          <p><span className="block text-[#958981]">{t("Wedding date")}</span><strong className="mt-1 block text-[#514541]">{weddingDate || t("Required above")}</strong></p>
          <p><span className="block text-[#958981]">{t("Guests and budget")}</span><strong className="mt-1 block text-[#514541]">{guests.toLocaleString("en-BD")} · {money(budget)}</strong></p>
          <p><span className="block text-[#958981]">{t("Selected items")}</span><strong className="mt-1 block text-[#514541]">{selectedItems.length} · {t("estimate")} {money(total)}</strong></p>
        </div>

        {error && <div role="alert" className="mt-5 rounded-xl border border-[#f1c8c5] bg-[#fff4f2] px-4 py-3 text-sm text-[#963d3d]">{error}</div>}

        <form onSubmit={submitPlan} className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="block text-xs font-semibold text-[#514541]">{t("Your full name")} <span className="text-[#a95f65]">*</span><input required minLength={2} maxLength={100} autoComplete="name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder={t("Name of the couple or contact person")} className="mt-2 h-11 w-full rounded-xl border border-[#e8dcd5] bg-white px-3.5 text-sm font-normal outline-none focus:border-[#a95f65]" /></label>
          <label className="block text-xs font-semibold text-[#514541]">{t("Email address")} <span className="text-[#a95f65]">*</span><input required type="email" maxLength={254} autoComplete="email" value={form.email} onChange={(event) => updateEmail(event.target.value)} placeholder="you@example.com" className="mt-2 h-11 w-full rounded-xl border border-[#e8dcd5] bg-white px-3.5 text-sm font-normal outline-none focus:border-[#a95f65]" /></label>
          {!emailVerified ? <div className="rounded-2xl border border-[#eee5df] bg-[#fcfaf8] p-4 sm:col-span-2"><div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-xs font-semibold text-[#514541]">{t("Verify your email before submitting")}</p><p className="mt-1 text-[11px] leading-5 text-[#8b7d77]">{t("We’ll email a six-digit code to this address. The code expires in ten minutes.")}</p></div><button type="button" onClick={sendEmailCode} disabled={sendingCode || !turnstileToken} className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-[#a95f65] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#914e55] disabled:cursor-not-allowed disabled:opacity-50">{sendingCode ? <><LoaderCircle size={14} className="animate-spin" /> {t("Sending code…")}</> : <><MailCheck size={14} /> {t(codeSent ? "Resend code" : "Send verification code")}</>}</button></div><div className="mt-3"><TurnstileWidget onToken={handleTurnstileToken} resetKey={turnstileResetKey} /></div>{codeSent && <div className="mt-4 flex flex-col gap-2 border-t border-[#eee5df] pt-4 sm:flex-row"><input type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} value={otpCode} onChange={(event) => setOtpCode(event.target.value.replace(/\D/g, "").slice(0, 6))} aria-label={t("Six-digit email code")} placeholder={t("Enter six-digit code")} className="h-10 min-w-0 flex-1 rounded-xl border border-[#e8dcd5] bg-white px-3.5 text-sm tracking-[.2em] outline-none focus:border-[#a95f65]" /><button type="button" onClick={verifyEmailCode} disabled={checkingCode || otpCode.length !== 6} className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-full border border-[#dbc8c1] bg-white px-4 py-2 text-xs font-semibold text-[#88555a] transition hover:bg-[#fff8f6] disabled:cursor-not-allowed disabled:opacity-50">{checkingCode ? <><LoaderCircle size={14} className="animate-spin" /> {t("Checking code…")}</> : t("Verify email")}</button></div>}</div> : <div role="status" className="flex items-center gap-2 rounded-xl border border-[#d8e7d5] bg-[#f3f8f1] px-4 py-3 text-xs font-semibold text-[#456c4a] sm:col-span-2"><CheckCircle2 size={16} />{t("Email verified")}</div>}
          <label className="block text-xs font-semibold text-[#514541]">{t("Phone / WhatsApp number")} <span className="text-[#a95f65]">*</span><input required type="tel" minLength={7} maxLength={30} autoComplete="tel" pattern="[+0-9 ()-]{7,30}" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} placeholder="+880 1XXX-XXXXXX" className="mt-2 h-11 w-full rounded-xl border border-[#e8dcd5] bg-white px-3.5 text-sm font-normal outline-none focus:border-[#a95f65]" /></label>
          <label className="block text-xs font-semibold text-[#514541]">{t("Wedding city / area")} <span className="text-[#a95f65]">*</span><input required minLength={2} maxLength={120} autoComplete="address-level2" value={form.eventLocation} onChange={(event) => setForm({ ...form, eventLocation: event.target.value })} placeholder="e.g. Gulshan, Dhaka" className="mt-2 h-11 w-full rounded-xl border border-[#e8dcd5] bg-white px-3.5 text-sm font-normal outline-none focus:border-[#a95f65]" /></label>
          <label className="block text-xs font-semibold text-[#514541] sm:col-span-2">{t("Anything else we should know?")} <span className="font-normal text-[#9a8d86]">{t("Optional")}</span><textarea maxLength={2000} rows={4} value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} placeholder={t("Tell us about your priorities, timing or questions.")} className="mt-2 w-full resize-y rounded-xl border border-[#e8dcd5] bg-white px-3.5 py-3 text-sm font-normal outline-none focus:border-[#a95f65]" /></label>
          <div className="flex flex-col gap-3 border-t border-[#f0e9e4] pt-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-5 text-[#948980]">{t("Your plan details and contact information will be sent to the Wish team.")}</p>
            <button type="submit" disabled={submitting || selectedItems.length === 0 || !emailVerified} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#a95f65] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#914e55] disabled:cursor-not-allowed disabled:opacity-50">{submitting ? <><LoaderCircle size={16} className="animate-spin" /> {t("Sending plan…")}</> : <><Send size={16} /> {t("Submit my plan")}</>}</button>
          </div>
        </form>
      </section></div>}

      {success && <div className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-[#211916]/55 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setSuccess(null); }}>
        <section role="dialog" aria-modal="true" aria-labelledby="plan-success-title" className="my-4 w-full max-w-lg overflow-hidden rounded-[1.6rem] border border-[#eee5df] bg-white shadow-2xl">
          <div className="relative overflow-hidden bg-[#382b29] px-6 py-7 text-white sm:px-8"><div className="pointer-events-none absolute -right-14 -top-20 h-52 w-52 rounded-full bg-[#a95f65]/35 blur-3xl" /><button type="button" aria-label={t("Close success message")} onClick={() => setSuccess(null)} className="absolute right-4 top-4 rounded-full border border-white/20 p-2 text-white/70 hover:bg-white/10 hover:text-white"><X size={16} /></button><span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-[#e7b7b3]"><CheckCircle2 size={25} /></span><p className="relative mt-5 text-[10px] font-bold uppercase tracking-[.2em] text-[#e7b7b3]">{t("Plan received")}</p><h2 id="plan-success-title" className="relative mt-2 font-serif text-3xl">{t("Your next step starts here.")}</h2><p className="relative mt-2 text-sm leading-6 text-white/70">{t("We’ve received your plan. Keep this token handy when you contact us.")}</p></div>
          <div className="p-5 sm:p-7">
            <p className="text-xs font-semibold text-[#81756e]">{t("YOUR UNIQUE PLAN TOKEN")}</p>
            <div className="mt-2 flex items-center justify-between gap-3 rounded-xl border border-[#eadbd4] bg-[#fbf8f5] px-4 py-3"><code className="break-all text-base font-bold tracking-[.12em] text-[#51413d] sm:text-lg">{success.planToken}</code><button type="button" onClick={copyToken} className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#ddc9c2] bg-white px-3 py-2 text-xs font-semibold text-[#88555a]">{copied ? <Check size={14} /> : <Copy size={14} />}{copied ? "Copied" : "Copy"}</button></div>
            <p className="mt-3 text-xs leading-5 text-[#91847d]">{t("Reference this token to ask about your request. The current estimate is ")}{money(success.estimatedTotal)}. <a href={`/plan-status?token=${encodeURIComponent(success.planToken)}`} className="font-semibold text-[#a95f65] underline underline-offset-2">{t("Look up this plan")}</a>.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {customer ? <div className="space-y-2"><a href="/dashboard" className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#a95f65] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#914e55]"><ArrowRight size={16} /> {t("Go to dashboard")}</a>{!planLinkedToAccount && <p className="text-[11px] leading-5 text-[#9a6d61]">{t("This plan was submitted with a different email. Use its token in your dashboard to link it.")}</p>}</div> : <a href={`/register?planToken=${encodeURIComponent(success.planToken)}&email=${encodeURIComponent(form.email)}`} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#a95f65] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#914e55]"><UserRoundPlus size={16} /> {t("Create an account")}</a>}
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#c9dfcd] bg-[#f1f8f1] px-4 py-3 text-sm font-semibold text-[#366a43] transition hover:bg-[#e7f2e8]"><MessageCircle size={16} /> {whatsappNumber ? t("Message Wish on WhatsApp") : t("Open WhatsApp")}</a>
            </div>
            <p className="mt-4 text-center text-[11px] leading-5 text-[#a0958e]">{t("Save the token before you close this message.")}</p>
          </div>
        </section>
      </div>}
    </>
  );
}
