import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ServiceIcon, type ServiceIconName } from "@/components/services/ServiceIcon";
import { EmailVisual, LeadVisual, MediaVisual, NativeVisual } from "@/components/services/ServiceVisuals";

interface Service {
  id: string;
  icon: ServiceIconName;
  title: string;
  summary: string;
  capabilities: string[];
  visual: ReactNode;
  span: string;
  tone: "white" | "tint";
  category: string;
  bestFor: string;
}

const SERVICES: Service[] = [
  {
    id: "email",
    category: "Owned channel",
    bestFor: "Lenders, insurers & DTC brands",
    icon: "email",
    title: "First-Party Email Marketing",
    summary:
      "Permission-based email programs built on audiences we own and maintain. We match your offer to subscribers whose recent behavior signals a real need, and protect deliverability with disciplined list hygiene.",
    capabilities: [
      "Owned, double opt-in subscriber files",
      "Behavioral and recency segmentation",
      "Dedicated sends and newsletter placements",
      "Inbox-placement and complaint monitoring",
    ],
    visual: <EmailVisual />,
    span: "lg:col-span-7",
    tone: "white",
  },
  {
    id: "native",
    category: "Paid placement",
    bestFor: "New-market launches & education-led offers",
    icon: "native",
    title: "Native Advertising",
    summary:
      "Editorial-style placements that earn attention instead of interrupting it — paired with pre-sell content that educates consumers before they ever reach your form.",
    capabilities: [
      "Content recommendation and in-feed networks",
      "Advertorial and comparison landers",
      "Structured headline and creative testing",
    ],
    visual: <NativeVisual />,
    span: "lg:col-span-5",
    tone: "tint",
  },
  {
    id: "media",
    category: "Paid media",
    bestFor: "Advertisers with clear CPA or ROAS targets",
    icon: "media",
    title: "Performance Media Buying",
    summary:
      "Our in-house team buys across search, social, native, and programmatic against your acquisition targets — and moves budget daily toward what is actually converting.",
    capabilities: [
      "CPA- and ROAS-based bidding",
      "Daily pacing and budget reallocation",
      "Creative production and iteration",
    ],
    visual: <MediaVisual />,
    span: "lg:col-span-5",
    tone: "tint",
  },
  {
    id: "leads",
    category: "Lead delivery",
    bestFor: "Sales floors, call centers & decision engines",
    icon: "leads",
    title: "Consumer Lead Generation",
    summary:
      "Exclusive and shared consumer leads captured through our own branded experiences, verified in real time, and delivered directly into your CRM, dialer, or decisioning engine.",
    capabilities: [
      "Multi-step, mobile-first lead flows",
      "Real-time validation and suppression",
      "Ping/post, direct post, and API delivery",
      "Custom filters by state, product, and profile",
    ],
    visual: <LeadVisual />,
    span: "lg:col-span-7",
    tone: "white",
  },
];

export function Services() {
  return (
    <section id="services" className="relative isolate overflow-hidden border-t border-line bg-white py-24 sm:py-32">
      <div aria-hidden className="absolute left-1/2 top-0 -z-10 h-[420px] w-[1100px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(238_244_255/0.9),transparent)]" />
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <Reveal className="lg:col-span-7">
            <SectionLabel index="02">Our Services</SectionLabel>
            <h2 className="mt-6 font-display text-display-lg font-semibold text-ink text-balance">
              Four disciplines. One accountable acquisition engine.
            </h2>
          </Reveal>
          <Reveal delay={0.06} className="lg:col-span-5">
            <p className="text-[16.5px] leading-[1.7] text-muted">
              Each service stands on its own, but most partners use them together. Owned audiences
              lower acquisition cost, paid media adds reach, and a shared quality layer keeps every
              lead to the same standard — whatever channel it came from.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 sm:mt-16 lg:grid-cols-12 lg:gap-5">
          {SERVICES.map((s, i) => (
            <Reveal
              as="article"
              key={s.id}
              delay={(i % 2) * 0.08}
              className={`group relative flex min-w-0 flex-col overflow-hidden rounded-[var(--radius-panel)] border border-line p-6 transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-float sm:p-8 ${s.span} ${
                s.tone === "tint" ? "bg-canvas" : "bg-white"
              }`}
            >
              {/* Signature top rule: grows across the card on hover */}
              <span aria-hidden className="absolute left-6 right-6 top-0 h-px bg-line sm:left-8 sm:right-8" />
              <span
                aria-hidden
                className="absolute left-6 top-0 h-[2px] w-12 bg-[linear-gradient(90deg,#315CFD,#13B8A6)] transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-[calc(100%-3rem)] sm:left-8 sm:group-hover:w-[calc(100%-4rem)]"
              />

              <div className="flex items-start justify-between gap-4">
                <ServiceIcon name={s.icon} />
                <div className="text-right">
                  <p className="font-mono text-[11px] text-subtle">{String(i + 1).padStart(2, "0")} / 04</p>
                  <p className="mt-1.5 inline-flex rounded-full border border-line bg-white px-2.5 py-0.5 text-[11.5px] text-ink-2">
                    {s.category}
                  </p>
                </div>
              </div>

              <h3 className="mt-7 font-display text-[25px] font-semibold leading-[1.15] tracking-[-0.025em] text-ink sm:text-[28px]">
                {s.title}
              </h3>
              <p className="mt-3 max-w-xl text-[15.5px] leading-[1.65] text-muted">{s.summary}</p>

              <p className="mt-6 font-mono text-[10.5px] uppercase tracking-[0.16em] text-subtle">Capabilities</p>
              <ul className={`mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-2 ${s.span === "lg:col-span-5" ? "lg:grid-cols-1" : ""}`}>
                {s.capabilities.map((c) => (
                  <li key={c} className="flex gap-2.5 text-[14px] leading-snug text-ink-2">
                    <svg width="16" height="16" viewBox="0 0 16 16" className="mt-px shrink-0" aria-hidden>
                      <circle cx="8" cy="8" r="7.25" fill="#EEF4FF" stroke="#DDE7FF" strokeWidth="0.75" />
                      <path d="M5 8.2l2 1.9 4-4.2" fill="none" stroke="#315CFD" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {c}
                  </li>
                ))}
              </ul>

              {/* Visual stage */}
              <div className="relative mt-8 flex flex-1 flex-col justify-end overflow-hidden rounded-2xl border border-line bg-[linear-gradient(180deg,#F8FAFC,#EEF4FF)] p-3 sm:p-4">
                <div aria-hidden className="bg-dots absolute inset-0 opacity-70 [mask-image:linear-gradient(180deg,black,transparent_80%)]" />
                <div className="relative transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1">
                  {s.visual}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
                <p className="text-[13px] text-muted">
                  <span className="text-subtle">Best for · </span>
                  <span className="text-ink-2">{s.bestFor}</span>
                </p>
                <a
                  href="#contact"
                  className="group/link inline-flex min-h-10 items-center gap-1.5 text-[13.5px] font-medium text-ink transition-colors hover:text-brand"
                  aria-label={`Discuss ${s.title}`}
                >
                  Discuss
                  <span className="relative block h-px w-4 bg-current transition-[width] duration-300 group-hover/link:w-6" aria-hidden />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
