"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, CalendarDays, Check, Heart, Sparkles } from "lucide-react";
import headerImage from "../../../../public/home/banner/bannerImg.webp";
import { useLocale } from "@/component/shared/locale-context";

const highlights = ["A plan made for you", "Trusted wedding services", "One lovely, clear budget"];

export default function Header() {
  const { t } = useLocale();
  return (
    <section className="relative overflow-hidden bg-[#fbf8f5] px-5 pb-16 pt-28 sm:px-8 sm:pb-20 md:pt-36 lg:px-12">
      <div className="pointer-events-none absolute -right-28 top-20 h-96 w-96 rounded-full bg-[#f9dfe4]/60 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-[#f5e9d8]/70 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.02fr_.98fr] lg:gap-16">
        <div className="max-w-2xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#eedbd4] bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[.17em] text-[#9c665c] shadow-sm">
            <Sparkles size={14} className="text-[#c67778]" /> {t("Your day, thoughtfully planned")}
          </div>
          <h1 className="font-serif text-5xl leading-[1.04] tracking-[-.045em] text-[#342725] sm:text-6xl lg:text-[72px]">
            {t("The beginning of")}<span className="mt-1 block italic text-[#bd7779]">{t("your forever")}</span>{t("starts here.")}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-[#756a66] sm:text-lg">
            {t("Plan a wedding that feels like you. Bring your budget, people, style and all the little details together in one calm, lovely place.")}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="#planner" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#a95f65] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_25px_-12px_#a95f65] transition hover:-translate-y-0.5 hover:bg-[#914e55]">
              {t("Start your wedding plan")} <ArrowRight size={17} />
            </Link>
            <Link href="#services" className="inline-flex items-center justify-center rounded-full border border-[#dfcfca] bg-[#f8efeb] px-7 py-3.5 text-sm font-semibold text-[#514541] transition hover:border-[#bd7779] hover:text-[#a95f65]">
              {t("Explore services")}
            </Link>
          </div>
          <div className="mt-9 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#766b66]">
            {highlights.map((item) => <span className="inline-flex items-center gap-2" key={item}><Check size={15} className="text-[#a95f65]" />{t(item)}</span>)}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[570px] lg:ml-auto">
          <div className="absolute -inset-3 rotate-3 rounded-[2rem] bg-[#ead9cd]" />
          <div className="relative h-[390px] overflow-hidden rounded-[1.7rem] bg-[#ead9cd] shadow-2xl sm:h-[510px]">
            <Image src={headerImage} alt="A romantic wedding celebration, ready to inspire your day" fill priority sizes="(max-width: 768px) 100vw, 48vw" className="object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#261a19]/55 via-transparent to-[#261a19]/5" />
            <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-[#57443f] shadow-lg backdrop-blur sm:left-7 sm:top-7">
              <CalendarDays size={15} className="text-[#a95f65]" /> {t("Made for your kind of love")}
            </div>
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-3 text-white sm:bottom-8 sm:left-8 sm:right-8">
              <div><p className="text-xs uppercase tracking-[.2em] text-white/75">{t("A day to remember")}</p><p className="mt-1 font-serif text-2xl italic sm:text-3xl">{t("Every detail, in harmony.")}</p></div>
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/50 bg-white/15 backdrop-blur"><Heart size={20} /></div>
            </div>
          </div>
          <div className="absolute -bottom-7 -left-3 hidden items-center gap-3 rounded-2xl border border-[#f0e8e3] bg-white p-4 shadow-xl sm:flex md:-left-10">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f7e8e6] text-[#a95f65]"><Sparkles size={19} /></div>
            <div><p className="text-xs text-[#8b7d77]">{t("Your wedding, your way")}</p><p className="mt-0.5 text-sm font-semibold text-[#342725]">{t("Plan the little things, too")}</p></div>
          </div>
        </div>
      </div>
      <a href="#planner" aria-label={t("Scroll to wedding planner")} className="relative mx-auto mt-16 flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-[.18em] text-[#8c7c75] hover:text-[#a95f65]"><ArrowDown size={15} /> {t("Make a little plan")}</a>
    </section>
  );
}
