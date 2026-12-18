"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Building2, Car, CreditCard, Landmark, ShoppingBag } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useId, useState, type KeyboardEvent } from "react";

interface Signal {
  label: string;
}

interface Industry {
  name: string;
  short: string;
  icon: LucideIcon;
  description: string;
  signals: Signal[];
  formats: string[];
  partners: string[];
  journey: string[];
}

const INDUSTRIES: Industry[] = [
  {
    name: "Personal Loans",
    short: "Personal Loans",
    icon: Landmark,
    description:
      "Applicants seeking installment loans for consolidation, home improvement, major purchases, and emergencies — filtered to your credit, income, and state eligibility rules.",
    signals: [
      { label: "Loan amount" },
      { label: "Credit band" },
      { label: "Loan purpose" },
      { label: "Employment & income" },
    ],
    formats: ["Exclusive leads", "Shared leads", "Ping/post"],
    partners: ["Online lenders", "Banks & credit unions", "Lending marketplaces"],
    journey: ["Compares rates", "Pre-qualifies", "Submits application", "Receives offer"],
  },
  {
    name: "Auto Insurance",
    short: "Auto Insurance",
    icon: Car,
    description:
      "In-market drivers comparing coverage at renewal, after a vehicle purchase, or following a rate increase — delivered as data leads, live transfers, or clicks.",
    signals: [
      { label: "Currently insured" },
      { label: "Renewal window" },
      { label: "Vehicles & drivers" },
      { label: "Driving record" },
    ],
    formats: ["Data leads", "Live transfers", "Clicks"],
    partners: ["Carriers", "Independent agencies", "Licensed call centers"],
    journey: ["Rate increase notice", "Compares quotes", "Speaks to an agent", "Binds policy"],
  },
  {
    name: "Financial Services",
    short: "Financial Services",
    icon: CreditCard,
    description:
      "Consumers exploring credit cards, banking products, debt relief, and credit improvement — with messaging reviewed against your disclosure requirements.",
    signals: [
      { label: "Product interest" },
      { label: "Credit goals" },
      { label: "Debt load" },
      { label: "Account activity" },
    ],
    formats: ["Qualified inquiries", "Account openers", "Inbound calls"],
    partners: ["Card issuers", "Digital banks", "Debt & credit services"],
    journey: ["Researches options", "Checks eligibility", "Applies online", "Opens account"],
  },
  {
    name: "Consumer Finance",
    short: "Consumer Finance",
    icon: Building2,
    description:
      "Point-of-need demand for lines of credit, refinancing, and specialty lending, sourced through compliant channels with clear consent and disclosure.",
    signals: [
      { label: "Ownership status" },
      { label: "Income range" },
      { label: "Time in market" },
      { label: "Existing obligations" },
    ],
    formats: ["Pre-screened applicants", "Ping/post", "API delivery"],
    partners: ["Specialty lenders", "Refinance providers", "Point-of-sale finance"],
    journey: ["Identifies a need", "Compares terms", "Completes application", "Gets funded"],
  },
  {
    name: "Direct-to-Consumer Brands",
    short: "DTC Brands",
    icon: ShoppingBag,
    description:
      "Customer acquisition for subscription, home, health, and lifestyle brands where lifetime value — not first-order cost — defines a good customer.",
    signals: [
      { label: "Category affinity" },
      { label: "Purchase recency" },
      { label: "Household profile" },
      { label: "Channel engagement" },
    ],
    formats: ["New customers (CPA)", "Revenue share", "Email sign-ups"],
    partners: ["Subscription brands", "Home & lifestyle", "Health & wellness"],
    journey: ["Discovers brand", "Reads review content", "First purchase", "Repeat customer"],
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function IndustryExplorer() {
  const [active, setActive] = useState(0);
  const uid = useId();
  const ind = INDUSTRIES[active];
  const Icon = ind.icon;

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const keys: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (!(e.key in keys)) return;
    e.preventDefault();
    const next = (active + keys[e.key] + INDUSTRIES.length) % INDUSTRIES.length;
    setActive(next);
    document.getElementById(`${uid}-tab-${next}`)?.focus();
  };

  return (
    <div className="grid gap-5 lg:grid-cols-12 lg:gap-8">
      {/* Selector */}
      <div
        role="tablist"
        aria-label="Industries"
        aria-orientation="vertical"
        className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1 lg:gap-0 lg:border-t lg:border-line"
      >
        {INDUSTRIES.map((item, i) => {
          const selected = i === active;
          return (
            <button
              key={item.name}
              id={`${uid}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`${uid}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={onKey}
              className={`group relative flex min-h-12 items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors duration-300 last:col-span-2 sm:last:col-span-1 lg:rounded-none lg:border-0 lg:border-b lg:border-line lg:px-0 lg:py-6 ${
                selected
                  ? "border-brand/30 bg-white shadow-soft lg:bg-transparent lg:shadow-none"
                  : "border-line bg-white/60 hover:border-line-strong lg:bg-transparent"
              }`}
            >
              {selected && (
                <motion.span
                  layoutId="industry-rail"
                  className="absolute -left-px bottom-0 top-0 hidden w-[2px] bg-[linear-gradient(180deg,#315CFD,#13B8A6)] lg:block"
                  transition={{ type: "spring", stiffness: 380, damping: 36 }}
                />
              )}
              <span
                className={`font-mono text-[11px] transition-colors lg:w-10 lg:pl-5 ${selected ? "text-brand" : "text-subtle"}`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                className={`flex-1 font-display font-semibold tracking-[-0.02em] transition-colors duration-300 text-[14.5px] sm:text-[15px] lg:text-[clamp(1.35rem,1rem+0.9vw,1.85rem)] lg:leading-tight ${
                  selected ? "text-ink" : "text-ink/45 group-hover:text-ink/75"
                }`}
              >
                <span className="lg:hidden">{item.short}</span>
                <span className="hidden lg:inline">{item.name}</span>
              </span>
              <ArrowRight
                aria-hidden
                className={`hidden size-5 shrink-0 transition-all duration-300 lg:block ${
                  selected ? "translate-x-0 text-brand opacity-100" : "-translate-x-2 text-subtle opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Detail panel */}
      <div
        id={`${uid}-panel`}
        role="tabpanel"
        aria-labelledby={`${uid}-tab-${active}`}
        className="relative min-h-[560px] overflow-hidden rounded-[var(--radius-panel)] border border-line bg-white shadow-card lg:col-span-7"
      >
        <div aria-hidden className="bg-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_70%_55%_at_100%_0%,black,transparent_70%)]" />
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={ind.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease }}
            className="relative p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand">
                  Vertical {String(active + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-display text-[28px] font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[34px]">
                  {ind.name}
                </h3>
              </div>
              <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-brand-100 bg-[linear-gradient(180deg,#FFFFFF,#EEF4FF)] text-brand shadow-soft">
                <Icon className="size-6" strokeWidth={1.6} aria-hidden />
              </span>
            </div>
            <p className="mt-4 max-w-xl text-[15.5px] leading-[1.65] text-muted">{ind.description}</p>

            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              <div>
                <p className="text-[13px] font-medium text-ink">Intent signals we qualify on</p>
                <ul className="mt-4 space-y-2.5">
                  {ind.signals.map((sig) => (
                    <li key={sig.label} className="flex items-center gap-3 text-[14px] text-ink-2">
                      <svg width="16" height="16" viewBox="0 0 16 16" className="shrink-0" aria-hidden>
                        <circle cx="8" cy="8" r="7.25" fill="#EEF4FF" stroke="#DDE7FF" strokeWidth="0.75" />
                        <path d="M5 8.2l2 1.9 4-4.2" fill="none" stroke="#315CFD" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {sig.label}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-6">
                <div>
                  <p className="text-[13px] font-medium text-ink">Delivered as</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {ind.formats.map((f) => (
                      <li key={f} className="rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-[12px] text-brand-600">
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-[13px] font-medium text-ink">Typical partners</p>
                  <ul className="mt-3 space-y-2">
                    {ind.partners.map((p) => (
                      <li key={p} className="flex items-center gap-2.5 text-[13.5px] text-ink-2">
                        <span className="size-1.5 rounded-full bg-teal" aria-hidden />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-9 border-t border-line pt-6">
              <p className="text-[13px] font-medium text-ink">Consumer journey we meet</p>
              <ol className="relative mt-5 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4">
                <span aria-hidden className="absolute left-[7px] right-[12%] top-[7px] hidden h-px bg-[linear-gradient(90deg,#BFD0FF,#71D6CB)] sm:block" />
                {ind.journey.map((step, i) => (
                  <li key={step} className="relative">
                    <span
                      className={`relative z-10 block size-[15px] rounded-full border-2 border-white ring-1 ${
                        i === ind.journey.length - 1 ? "bg-teal ring-teal/40" : "bg-brand ring-brand/30"
                      }`}
                      aria-hidden
                    />
                    <p className="mt-2.5 font-mono text-[10px] text-subtle">Step {i + 1}</p>
                    <p className="mt-0.5 text-[13px] leading-snug text-ink-2">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
