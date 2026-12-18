import { Building2, Landmark, ShieldCheck, ShoppingBag } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

interface Audience {
  icon: LucideIcon;
  title: string;
  body: string;
}

const AUDIENCES: Audience[] = [
  { icon: Building2, title: "U.S. advertisers", body: "Performance teams with clear CPA or CPL targets." },
  { icon: Landmark, title: "Financial institutions", body: "Lenders, banks, credit unions, and fintech platforms." },
  { icon: ShieldCheck, title: "Insurance providers", body: "Carriers, agencies, and licensed distribution networks." },
  { icon: ShoppingBag, title: "Direct brands", body: "Consumer brands growing customer lifetime value." },
];

const HIGHLIGHTS: { title: string; body: string }[] = [
  {
    title: "Scalable acquisition",
    body: "Start with controlled test volume, then scale across channels and states as your acceptance and conversion data confirm quality.",
  },
  {
    title: "Transparent reporting",
    body: "Source, sub-ID, and creative-level visibility, with reporting reconciled against your own downstream results.",
  },
  {
    title: "Flexible partnership models",
    body: "Pricing structures that fit how your business recognizes value — from per-lead to revenue share.",
  },
  {
    title: "Quality-focused delivery",
    body: "Agreed acceptance criteria, return policies, and continuous feedback loops that keep standards from drifting.",
  },
  {
    title: "Dedicated account support",
    body: "A named account lead and operations contact who know your program, your caps, and your goals.",
  },
];

const MODELS: { model: string; basis: string; fit: string }[] = [
  { model: "Cost per lead", basis: "Per verified lead", fit: "Lending & insurance" },
  { model: "Cost per acquisition", basis: "Per funded / bound / sale", fit: "Outcome-driven teams" },
  { model: "Revenue share", basis: "Share of realized value", fit: "DTC & subscription" },
  { model: "Managed media", basis: "Fee on managed spend", fit: "In-house funnels" },
];

export function Partnerships() {
  return (
    <section id="partnerships" className="py-6 sm:py-10">
      <Container className="!px-3 sm:!px-6">
        <div className="relative isolate overflow-hidden rounded-[28px] bg-night px-5 py-16 text-white sm:px-10 sm:py-20 lg:px-16 lg:py-24">
          <div aria-hidden className="absolute inset-0 -z-10">
            <div className="bg-grid absolute inset-0 opacity-[0.5] invert [mask-image:radial-gradient(ellipse_70%_60%_at_80%_0%,black,transparent_70%)]" />
            <div className="absolute -right-40 -top-40 h-[520px] w-[620px] rounded-full bg-[radial-gradient(closest-side,rgb(49_92_253/0.35),transparent)]" />
            <div className="absolute -bottom-48 -left-40 h-[480px] w-[560px] rounded-full bg-[radial-gradient(closest-side,rgb(19_184_166/0.18),transparent)]" />
          </div>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <Reveal className="lg:col-span-7">
              <SectionLabel index="06" tone="dark">
                Advertiser Partnerships
              </SectionLabel>
              <h2 className="mt-6 font-display text-display-lg font-semibold text-balance">
                Built for advertisers who measure everything.
              </h2>
            </Reveal>
            <Reveal delay={0.06} className="lg:col-span-5">
              <p className="text-[16.5px] leading-[1.7] text-white/65">
                We partner with U.S.-based advertisers, financial institutions, insurance providers,
                and direct brands that want acquisition they can forecast, audit, and grow with
                confidence.
              </p>
            </Reveal>
          </div>

          <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 min-[430px]:grid-cols-2 lg:grid-cols-4">
            {AUDIENCES.map(({ icon: Icon, title, body }, i) => (
              <Reveal as="li" key={title} delay={i * 0.05} className="bg-night/90 p-5 sm:p-6">
                <Icon className="size-5 text-teal" strokeWidth={1.75} aria-hidden />
                <p className="mt-4 font-display text-[16px] font-semibold">{title}</p>
                <p className="mt-1 text-[13.5px] leading-snug text-white/55">{body}</p>
              </Reveal>
            ))}
          </ul>

          <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-14">
            <ol className="lg:col-span-7">
              {HIGHLIGHTS.map((h, i) => (
                <Reveal
                  as="li"
                  key={h.title}
                  delay={i * 0.04}
                  className="grid grid-cols-[2.25rem_1fr] gap-x-3 border-t border-white/10 py-5 first:border-t-0 first:pt-0"
                >
                  <span className="pt-1 font-mono text-[11.5px] text-teal">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-display text-[18px] font-semibold tracking-[-0.01em]">{h.title}</h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.6] text-white/60">{h.body}</p>
                  </div>
                </Reveal>
              ))}
            </ol>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm sm:p-6">
                <p className="text-[14px] font-medium">Partnership models</p>
                <p className="mt-1 text-[12.5px] text-white/50">
                  Structured around the outcome you already report on.
                </p>
                <ul className="mt-5 divide-y divide-white/10">
                  {MODELS.map((m) => (
                    <li key={m.model} className="flex items-start justify-between gap-4 py-3.5">
                      <div>
                        <p className="text-[14px] font-medium">{m.model}</p>
                        <p className="mt-0.5 text-[12.5px] text-white/50">{m.basis}</p>
                      </div>
                      <span className="shrink-0 rounded-full border border-white/15 px-2.5 py-1 text-[11px] text-white/70">
                        {m.fit}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-16 border-t border-white/10 pt-12 sm:mt-20 sm:pt-14">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <h3 className="font-display text-[clamp(1.9rem,1.3rem+2.4vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
                  Let&apos;s Build Something Together.
                </h3>
                <p className="mt-4 text-[16px] leading-[1.65] text-white/60">
                  Share your targets, verticals, and delivery requirements. We&apos;ll come back
                  with a program outline, recommended test budget, and realistic volume ranges.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <ButtonLink href="#contact" variant="light" arrow>
                  Start a Partnership
                </ButtonLink>
                <ButtonLink href="#services" variant="outline-dark">
                  Review Our Services
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
