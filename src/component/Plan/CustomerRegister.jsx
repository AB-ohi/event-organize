"use client";

import Link from "next/link";
import { cloneElement, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  LoaderCircle,
  UserRoundPlus,
} from "lucide-react";
import { useLocale } from "@/component/shared/locale-context";

export default function CustomerRegister({
  planToken = "",
  initialEmail = "",
}) {
  const { t } = useLocale();
  const [form, setForm] = useState({
    name: "",
    email: initialEmail,
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [complete, setComplete] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    if (form.password !== form.confirmPassword)
      return setError(t("The passwords do not match."));
    setSubmitting(true);
    try {
      const response = await fetch("/api/customer-accounts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          password: form.password,
          ...(planToken ? { planToken } : {}),
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok)
        throw new Error(
          data?.error?.message || "Could not create your account.",
        );
      setComplete(true);
    } catch (submitError) {
      setError(submitError.message || "Could not create your account.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#fbf8f5] px-4 py-12 sm:py-20">
      <div className="mx-auto max-w-md">
        <Link
          href="/explore-plan"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#806b64] hover:text-[#a95f65]"
        >
          <ArrowLeft size={16} /> {t("Back to your plan")}
        </Link>
        <section className="mt-6 rounded-[1.5rem] border border-[#eadbd4] bg-white p-6 shadow-sm sm:p-8">
          {complete ? (
            <div className="py-4 text-center">
              <CheckCircle2 className="mx-auto text-[#58835c]" size={42} />
              <h1 className="mt-4 font-serif text-3xl text-[#342725]">
                {t("Account created")}
              </h1>
              <p className="mt-3 text-sm leading-6 text-[#83766f]">
                {t("Your account details have been saved")}
                {planToken ? ` ${t("and linked to plan")} ${planToken}` : ""}. {t("Keep your plan token for follow-up.")}
              </p>
              <Link
                href="/login"
                className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-[#a95f65] px-6 text-sm font-semibold text-white"
              >
                {t("Sign in to your dashboard")}
              </Link>
            </div>
          ) : (
            <>
              <p className="text-xs font-bold uppercase tracking-[.18em] text-[#a95f65]">
                {t("Your Wish account")}
              </p>
              <h1 className="mt-2 font-serif text-3xl text-[#342725]">
                {t("Create an account")}
              </h1>
              <p className="mt-2 text-sm leading-6 text-[#83766f]">
                {t("Save your contact details and link them to your submitted plan.")}
              </p>
              {planToken && (
                <p className="mt-4 rounded-xl bg-[#fbf8f5] px-3 py-2 text-xs text-[#796c65]">
                  {t("Plan token")}: <strong className="break-all">{planToken}</strong>
                </p>
              )}
              {error && (
                <p
                  role="alert"
                  className="mt-4 rounded-xl border border-[#f1c8c5] bg-[#fff4f2] px-3 py-2.5 text-sm text-[#963d3d]"
                >
                  {error}
                </p>
              )}
              <form onSubmit={submit} className="mt-5 space-y-4">
                <Field label={t("Full name")} required>
                  <input
                    required
                    minLength={2}
                    maxLength={100}
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </Field>
                <Field label={t("Email")} required>
                  <input
                    required
                    type="email"
                    maxLength={254}
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                  />
                </Field>
                <Field label={t("Phone / WhatsApp")} required>
                  <input
                    required
                    type="tel"
                    minLength={7}
                    maxLength={30}
                    pattern="[+0-9 ()-]{7,30}"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                  />
                </Field>
                <Field label={t("Password (at least 10 characters)")} required>
                  <input
                    required
                    type="password"
                    minLength={10}
                    maxLength={128}
                    autoComplete="new-password"
                    value={form.password}
                    onChange={(e) =>
                      setForm({ ...form, password: e.target.value })
                    }
                  />
                </Field> 
                <Field label={t("Confirm password")} required>
                  <input
                    required
                    type="password"
                    minLength={10}
                    maxLength={128}
                    autoComplete="new-password"
                    value={form.confirmPassword}
                    onChange={(e) =>
                      setForm({ ...form, confirmPassword: e.target.value })
                    }
                  />
                </Field>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#a95f65] px-5 text-sm font-semibold text-white hover:bg-[#914e55] disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <LoaderCircle size={16} className="animate-spin" />{" "}
                      {t("Creating account…")}
                    </>
                  ) : (
                    <>
                      <UserRoundPlus size={16} /> {t("Create account")}
                    </>
                  )}
                </button>
              </form>
            </>
          )}
        </section>
      </div>
    </main>
  );
}

function Field({ label, required, children }) {
  return (
    <label className="block text-xs font-semibold text-[#514541]">
      {label}
      {required && <span className="ml-1 text-[#a95f65]">*</span>}
      <span className="mt-2 block">
        {cloneElement(children, {
          className:
            "h-11 w-full rounded-xl border border-[#e8dcd5] bg-white px-3.5 text-sm font-normal outline-none focus:border-[#a95f65]",
        })}
      </span>
    </label>
  );
}
