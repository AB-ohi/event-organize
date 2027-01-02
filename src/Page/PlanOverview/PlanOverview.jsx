"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Circle,
  Heart,
  MapPin,
  Send,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";
import heroImage from "../../../public/home/banner/bannerImg.webp";
import { buildPlanItems, getItemPrice } from "@/data/planCatalog";
import PlanSubmit from "@/component/Plan/PlanSubmit";
import { useLocale } from "@/component/shared/locale-context";

const formatMoney = (amount) =>
  `৳${Math.round(amount).toLocaleString("en-BD")}`;

const chapters = [
  {
    number: "01",
    title: "Find your setting",
    note: "A place that feels right for your people.",
    categories: ["venue", "decor"],
    icon: MapPin,
    tone: "bg-[#f5e9e3] text-[#a95f65]",
  },
  {
    number: "02",
    title: "Welcome everyone",
    note: "Thoughtful food and comfort for your guests.",
    categories: ["food"],
    icon: Heart,
    tone: "bg-[#f5efdf] text-[#9b7741]",
  },
  {
    number: "03",
    title: "Get ready to glow",
    note: "The looks and little rituals that feel like you.",
    categories: ["outfits"],
    icon: Sparkles,
    tone: "bg-[#eee9f1] text-[#88728e]",
  },
  {
    number: "04",
    title: "Keep the moments",
    note: "Music, laughter and memories to take home.",
    categories: ["photo", "entertainment"],
    icon: Heart,
    tone: "bg-[#e9eee7] text-[#71856e]",
  },
  {
    number: "05",
    title: "Take care of the details",
    note: "The extra touches that make the day flow.",
    categories: ["extras"],
    icon: Check,
    tone: "bg-[#e8eef0] text-[#657d83]",
  },
];

export default function PlanOverview({
  budget,
  guests,
  date,
  done,
  selectedIds,
}) {
  const { locale, t } = useLocale();
  const [submitOpen, setSubmitOpen] = useState(false);
  const [catalogItems, setCatalogItems] = useState([]);
  const planItems = useMemo(() => buildPlanItems(catalogItems), [catalogItems]);
  const selectedItems = useMemo(
    () => planItems.filter((item) => selectedIds.includes(item.id)),
    [planItems, selectedIds],
  );
  const selectedVenue = selectedItems.find((item) => item.category === "venue");
  const total = selectedItems.reduce(
    (sum, item) => sum + getItemPrice(item, guests),
    0,
  );
  const remaining = budget - total;
  const checklistDone = done.split("").filter((value) => value === "1").length;
  const planHref = `/explore-plan?budget=${budget}&guests=${guests}&done=${done}${date ? `&date=${date}` : ""}${selectedIds.length ? `&selected=${encodeURIComponent(selectedIds.join(","))}` : ""}`;

  useEffect(() => {
    let active = true;
    fetch("/api/catalog", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((data) => {
        if (active) setCatalogItems(data.items || []);
      })
      .catch(() => {
        if (active) setCatalogItems([]);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="overflow-hidden bg-[#fbf8f5] text-[#342725]">
      <section className="relative min-h-[690px] overflow-hidden px-5 pb-16 pt-32 sm:px-8 sm:pt-36 lg:min-h-[760px] lg:px-12">
        <div className="pointer-events-none absolute -right-44 -top-24 h-[560px] w-[560px] rounded-full bg-[#f2dfd8]/75 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
          <div className="animate-enter">
            <Link
              href={planHref}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#8c716b] transition hover:text-[#a95f65]"
            >
              <ArrowLeft size={15} /> {t("Back to your plan")}
            </Link>
            <p className="mt-9 inline-flex items-center gap-2 rounded-full border border-[#eadbd4] bg-white/75 px-4 py-2 text-xs font-bold uppercase tracking-[.16em] text-[#a95f65]">
              <Sparkles size={14} /> {t("Your plan, in motion")}
            </p>
            <h1 className="mt-5 max-w-2xl font-serif text-5xl leading-[1.04] tracking-[-.045em] sm:text-6xl lg:text-[72px]">
              {t("A glimpse of the day")}{" "}
              <span className="italic text-[#bd7779]">
                {t("you’re creating.")}
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#766b66] sm:text-lg">
              {t(
                "Scroll through your choices as they come together. Each part of your celebration has a place, a feeling and a plan.",
              )}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#your-day"
                className="inline-flex items-center gap-2 rounded-full bg-[#a95f65] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#914e55]"
              >
                {t("Walk through my day")} <ArrowDown size={16} />
              </a>
              <Link
                href={planHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#ddc9c2] bg-white/80 px-6 py-3.5 text-sm font-semibold text-[#88555a] transition hover:border-[#a95f65]"
              >
                {t("Edit selections")} <ArrowRight size={15} />
              </Link>
            </div>
            <div className="mt-9 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                {
                  icon: CalendarDays,
                  label: t("Your date"),
                  value: date
                    ? new Date(`${date}T12:00:00`).toLocaleDateString(
                        locale === "bn" ? "bn-BD" : "en-GB",
                        { day: "numeric", month: "short" },
                      )
                    : t("To be decided"),
                },
                {
                  icon: Users,
                  label: t("Your people"),
                  value: `${guests} ${t("guests")}`,
                },
                {
                  icon: Wallet,
                  label: t("Your budget"),
                  value: formatMoney(budget),
                },
                {
                  icon: Check,
                  label: t("Checklist"),
                  value: `${checklistDone} ${t("of 4 done")}`,
                },
              ].map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white bg-white/75 p-3.5 shadow-sm backdrop-blur sm:p-4"
                >
                  <Icon size={16} className="text-[#a95f65]" />
                  <p className="mt-3 text-[10px] uppercase tracking-wide text-[#978982] sm:text-xs">
                    {t(label)}
                  </p>
                  <p className="mt-1 truncate text-xs font-semibold text-[#514541] sm:text-sm">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="animate-enter relative mx-auto w-full max-w-[540px]">
            <div className="absolute -inset-3 rotate-2 rounded-[2rem] bg-[#ead9cd]" />
            <div className="relative h-[410px] overflow-hidden rounded-[1.7rem] shadow-2xl sm:h-[530px]">
              <Image
                unoptimized
                src={selectedVenue?.image ?? heroImage}
                alt={
                  selectedVenue
                    ? `${selectedVenue.name} wedding venue`
                    : "Wedding inspiration for your plan"
                }
                fill
                priority
                sizes="(max-width: 768px) 100vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#261a19]/65 via-transparent to-[#261a19]/5" />
              <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-[#57443f] shadow-lg backdrop-blur">
                <Heart size={14} className="text-[#a95f65]" />{" "}
                {t("A day that feels like yours")}
              </div>
              <div className="absolute inset-x-6 bottom-6 sm:inset-x-8 sm:bottom-8">
                <p className="text-xs uppercase tracking-[.2em] text-white/75">
                  {t("The celebration you’re shaping")}
                </p>
                <h2 className="mt-1 font-serif text-3xl italic text-white sm:text-4xl">
                  {t("Every choice tells your story.")}
                </h2>
                {selectedVenue && (
                  <p className="mt-2 text-sm text-white/85">
                    {t("Your venue pick: ")}
                    {selectedVenue.name}
                  </p>
                )}
              </div>
            </div>
            <div className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-2xl border border-[#f0e8e3] bg-white p-4 shadow-xl sm:-left-8">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f7e8e6] text-[#a95f65]">
                <Sparkles size={18} />
              </div>
              <div>
                <p className="text-xs text-[#8b7d77]">
                  {t("Your plan is taking shape")}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#342725]">
                  {selectedItems.length} {t("thoughtful choices")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="your-day"
        className="scroll-mt-20 px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="scroll-reveal mb-14 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#a95f65]">
              A day in chapters
            </p>
            <h2 className="mt-3 font-serif text-4xl tracking-[-.035em] text-[#342725] sm:text-5xl">
              Watch your plan come together.
            </h2>
            <p className="mt-4 leading-7 text-[#766b66]">
              As you scroll, follow the pieces you picked from the first welcome
              to the last little detail.
            </p>
          </div>

          <div className="timeline-scroll-root relative">
            <div className="absolute bottom-8 left-[19px] top-8 w-px bg-[#e7d9d2] sm:left-[31px]" />
            <div className="timeline-fill absolute bottom-8 left-[19px] top-8 w-px bg-[#a95f65] sm:left-[31px]" />
            <div className="space-y-7 sm:space-y-9">
              {chapters.map((chapter) => {
                const Icon = chapter.icon;
                const items = selectedItems.filter((item) =>
                  chapter.categories.includes(item.category),
                );
                return (
                  <article
                    key={chapter.number}
                    className="scroll-reveal relative grid gap-4 pl-14 sm:grid-cols-[.85fr_1.15fr] sm:gap-8 sm:pl-20"
                  >
                    <div className="absolute left-0 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border-4 border-[#fbf8f5] bg-[#a95f65] text-white shadow-sm sm:left-2 sm:h-12 sm:w-12">
                      <span className="text-[10px] font-bold sm:text-xs">
                        {chapter.number}
                      </span>
                    </div>
                    <div className="self-center py-3">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-full ${chapter.tone}`}
                      >
                        <Icon size={18} />
                      </span>
                      <h3 className="mt-3 font-serif text-2xl text-[#342725] sm:text-3xl">
                        {t(chapter.title)}
                      </h3>
                      <p className="mt-2 max-w-sm text-sm leading-6 text-[#83766f]">
                        {t(chapter.note)}
                      </p>
                    </div>
                    <div className="rounded-[1.4rem] border border-[#eee5df] bg-white p-4 shadow-[0_15px_50px_-40px_rgba(52,39,37,.5)] sm:p-5">
                      {items.length ? (
                        <div className="space-y-2.5">
                          {items.map((item) => (
                            <div
                              key={item.id}
                              className="flex items-center justify-between gap-4 rounded-xl bg-[#fcfaf8] p-3.5"
                            >
                              <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-[#514541]">
                                  {item.name}
                                </p>
                                <p className="mt-1 line-clamp-1 text-xs text-[#988b84]">
                                  {item.description}
                                </p>
                              </div>
                              <span className="shrink-0 text-xs font-semibold text-[#6e625d]">
                                {formatMoney(getItemPrice(item, guests))}
                                {item.perDay ? " / day" : ""}
                              </span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="flex min-h-[90px] items-center gap-3 rounded-xl border border-dashed border-[#e8dcd5] bg-[#fdfbf9] px-4">
                          <Circle
                            size={17}
                            className="shrink-0 text-[#c6b7af]"
                          />
                          <p className="text-sm text-[#92847c]">
                            Still open in your plan. You can add a choice later.
                          </p>
                        </div>
                      )}
                      <div className="mt-3 flex items-center justify-between border-t border-[#f0e9e4] pt-3 text-xs">
                        <span className="text-[#9a8d86]">
                          {items.length
                            ? `${items.length} ${items.length === 1 ? "choice" : "choices"} in your plan`
                            : "Ready when you are"}
                        </span>
                        {items.length > 0 && (
                          <span className="font-semibold text-[#a95f65]">
                            {formatMoney(
                              items.reduce(
                                (sum, item) => sum + getItemPrice(item, guests),
                                0,
                              ),
                            )}
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 sm:px-8 lg:px-12 lg:pb-28">
        <div className="scroll-reveal mx-auto max-w-7xl overflow-hidden rounded-[1.8rem] bg-[#382b29] p-6 text-white sm:p-10 lg:p-12">
          <div className="grid gap-9 lg:grid-cols-[1fr_.8fr] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.2em] text-[#e7b7b3]">
                The plan so far
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl">
                A celebration with room to breathe.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-white/65">
                Your current picks are gathered here. You can still edit the
                details, switch options or keep exploring.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[.06] p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-white/70">
                  Selected plan estimate
                </span>
                <span className="text-xl font-semibold">
                  {formatMoney(total)}
                </span>
              </div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  style={{ width: `${Math.min((total / budget) * 100, 100)}%` }}
                  className={`h-full rounded-full transition-[width] duration-300 ${remaining < 0 ? "bg-[#e18c82]" : "bg-[#d6a9a2]"}`}
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="text-white/55">
                  Budget {formatMoney(budget)}
                </span>
                <span
                  className={
                    remaining < 0
                      ? "font-semibold text-[#f0a197]"
                      : "font-semibold text-[#c4d5be]"
                  }
                >
                  {remaining < 0
                    ? `${formatMoney(Math.abs(remaining))} over`
                    : `${formatMoney(remaining)} left`}
                </span>
              </div>
              {remaining < 0 && (
                <p role="alert" className="mt-3 text-xs text-[#f0a197]">
                  Your current choices are above budget. Adjust them to bring
                  the estimate back in range.
                </p>
              )}
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={planHref}
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#51413d] transition hover:bg-[#f7e8e6]"
            >
              Back to plan <ArrowLeft size={15} />
            </Link>
            <Link
              href="/#services"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Explore more services <ArrowRight size={15} />
            </Link>
            <button
              type="button"
              onClick={() => setSubmitOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-[#a95f65] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#914e55]"
            >
              <Send size={15} />
              {t("Submit plan")}
            </button>
          </div>
        </div>
      </section>
      <PlanSubmit
        open={submitOpen}
        onClose={() => setSubmitOpen(false)}
        weddingDate={date}
        guests={guests}
        budget={budget}
        selectedItems={selectedItems}
      />
      <div className="pb-8 text-center text-xs text-[#a0928c]">
        {t(
          "Your animated overview is a visual preview. Vendor confirmations and bookings happen separately.",
        )}
      </div>
    </main>
  );
}
