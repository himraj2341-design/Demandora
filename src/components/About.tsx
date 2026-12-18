import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

interface Principle {
  label: string;
  title: string;
  body: string;
}

const PRINCIPLES: Principle[] = [
  {
    label: "Mission",
    title: "Make customer acquisition accountable.",
    body: "We help advertisers grow by connecting them with consumers who have a genuine need — and by tying every dollar of media to an outcome both sides can measure.",
  },
  {
    label: "Vision",
    title: "Be the partner advertisers build their plans around.",
    body: "We want to be the first call a lender, insurer, or consumer brand makes when it needs to enter a market, scale a channel, or protect margin in a volatile cost environment.",
  },
  {
    label: "Philosophy",
    title: "Quality compounds. Shortcuts don’t.",
    body: "Volume that doesn’t convert is a cost, not a result. We would rather deliver fewer leads that close than inflate a dashboard — and we price, filter, and report accordingly.",
  },
];

interface Capability {
  title: string;
  body: string;
}

const OPERATIONS: Capability[] = [
  {
    title: "Strategy & program design",
    body: "Offer positioning, channel mix, pricing model, and acceptance criteria defined with your team before the first impression is bought.",
  },
  {
    title: "Audience development",
    body: "Permission-based first-party email files and lookalike audiences, segmented by intent signals, life stage, and recency of engagement.",
  },
  {
    title: "Media operations",
    body: "In-house buyers manage native, search, social, and programmatic campaigns daily — with creative testing and bid management handled under one roof.",
  },
  {
    title: "Compliance & lead quality",
    body: "Consent capture, data validation, duplicate suppression, and fraud screening are built into the flow, not bolted on after delivery.",
  },
  {
    title: "Data, attribution & reporting",
    body: "Source-level reporting tied to your downstream outcomes, so optimization is based on funded loans and bound policies — not just form fills.",
  },
  {
    title: "Partner & account management",
    body: "A dedicated team accountable for pacing, quality feedback loops, and the day-to-day health of your program.",
  },
];

export function About() {
  return (
    <section id="about" className="relative isolate overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="bg-dots absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_45%_40%_at_100%_0%,black,transparent_75%)]" />
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <Reveal>
              <SectionLabel index="01">About Us</SectionLabel>
              <h2 className="mt-6 font-display text-display-lg font-semibold text-ink text-balance">
                A strategic acquisition partner, not another traffic source.
              </h2>
            </Reveal>
          </div>
          <div className="space-y-5 text-[16.5px] leading-[1.7] text-ink-2 lg:col-span-5 lg:col-start-8 lg:pt-14">
            <Reveal delay={0.05}>
              <p>
                Demandora is a performance marketing and consumer lead generation company serving
                advertisers across the United States. We operate our own audiences and media
                programs, which means we control the quality of what we deliver — from the first
                touchpoint to the moment a lead reaches your systems.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                Our work is concentrated in categories where trust and compliance matter most:
                personal lending, auto insurance, financial services, and direct-to-consumer brands
                with considered purchases. We plan alongside your growth, underwriting, and
                compliance teams so that scale never comes at the expense of standards.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Mission / Vision / Philosophy */}
        <div className="mt-16 grid border-y border-line sm:mt-20 md:grid-cols-3">
          {PRINCIPLES.map((p, i) => (
            <Reveal
              key={p.label}
              delay={i * 0.06}
              className={`py-8 md:px-8 md:py-10 ${i > 0 ? "border-t border-line md:border-l md:border-t-0" : "md:pl-0"} ${
                i === 2 ? "md:pr-0" : ""
              }`}
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand">{p.label}</p>
              <h3 className="mt-4 font-display text-[22px] font-semibold leading-[1.25] tracking-[-0.015em] text-ink">
                {p.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-muted">{p.body}</p>
            </Reveal>
          ))}
        </div>

        {/* Operational capabilities */}
        <div className="mt-16 grid gap-10 sm:mt-20 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Reveal className="lg:sticky lg:top-28">
              <h3 className="font-display text-display-md font-semibold text-ink">Operational capabilities</h3>
              <p className="mt-4 max-w-sm text-[15.5px] leading-[1.65] text-muted">
                Every program runs on the same operating model: one accountable team covering
                strategy, media, compliance, and reporting — so nothing gets lost between vendors.
              </p>
              <div className="mt-8 hidden rounded-2xl border border-line bg-white p-5 shadow-soft lg:block">
                <p className="text-[13px] font-medium text-ink">Typical program launch</p>
                <ol className="mt-4 space-y-3">
                  {[
                    ["Week 1", "Discovery, criteria & integration specs"],
                    ["Week 2", "Test budgets, creative & data validation"],
                    ["Week 3+", "Controlled scale with weekly quality reviews"],
                  ].map(([when, what]) => (
                    <li key={when} className="flex gap-3 text-[13px]">
                      <span className="w-14 shrink-0 font-mono text-[11.5px] text-brand">{when}</span>
                      <span className="text-ink-2">{what}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
          <ol className="lg:col-span-8">
            {OPERATIONS.map((op, i) => (
              <Reveal
                as="li"
                key={op.title}
                delay={(i % 2) * 0.04}
                className="group grid grid-cols-[2.5rem_1fr] gap-x-4 border-t border-line py-6 last:border-b sm:grid-cols-[3.5rem_1fr_1.35fr] sm:gap-x-6"
              >
                <span className="pt-0.5 font-mono text-[12px] text-subtle transition-colors group-hover:text-brand">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h4 className="font-display text-[17.5px] font-semibold tracking-[-0.01em] text-ink">{op.title}</h4>
                <p className="col-start-2 mt-2 text-[15px] leading-[1.6] text-muted sm:col-start-3 sm:mt-0">{op.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
