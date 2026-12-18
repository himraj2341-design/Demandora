import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LeadFunnel } from "@/components/leads/LeadFunnel";
import { ValidationPipeline } from "@/components/leads/QualityPipeline";

interface Principle {
  title: string;
  body: string;
}

const PRINCIPLES: Principle[] = [
  {
    title: "Consumer intent",
    body: "We reach people at the moment of need — comparing rates, facing a renewal, planning a purchase — and let them self-identify through the questions they answer.",
  },
  {
    title: "Lead quality",
    body: "Quality is defined by your outcomes. We align acceptance criteria up front and use your contact, approval, and funding data to refine sourcing.",
  },
  {
    title: "Audience segmentation",
    body: "Leads are segmented by product, geography, credit profile, and urgency, so each buyer receives the consumers it is best positioned to serve.",
  },
  {
    title: "Conversion funnels",
    body: "Mobile-first, multi-step flows reduce friction without diluting intent. Every step is measured for both completion rate and downstream quality.",
  },
  {
    title: "Compliance-conscious acquisition",
    body: "Clear disclosures, documented consent, and suppression lists are standard. Records are retained so your compliance team can audit any lead on request.",
  },
  {
    title: "Scalable lead delivery",
    body: "Delivery adapts to your stack — ping/post, direct post, API, or live transfer — with caps, schedules, and filters you control in real time.",
  },
];

export function LeadGeneration() {
  return (
    <section id="lead-generation" className="bg-wash-teal relative border-t border-line py-24 sm:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
          <Reveal className="lg:col-span-5">
            <SectionLabel index="05">Lead Generation</SectionLabel>
            <h2 className="mt-6 font-display text-display-lg font-semibold text-ink text-balance">
              Fewer, better leads — delivered the moment they&apos;re ready.
            </h2>
            <p className="mt-5 text-[16.5px] leading-[1.7] text-muted">
              Our lead programs are designed backwards from your sales floor. We start with what a
              good customer looks like to you, then build the audience, questions, and quality
              checks that consistently produce more of them.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-3 text-[13px]">
              {[
                ["Exclusive", "Sold to one buyer only"],
                ["Shared", "Up to an agreed cap"],
                ["Live transfer", "Warm, pre-qualified calls"],
                ["Click & call", "Intent-qualified traffic"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-xl border border-line bg-white px-4 py-3">
                  <p className="font-medium text-ink">{k}</p>
                  <p className="mt-0.5 text-[12.5px] text-muted">{v}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal y={28} delay={0.08} className="lg:col-span-7">
            <LeadFunnel />
          </Reveal>
        </div>

        <Reveal y={24} className="mt-6 lg:mt-8">
          <ValidationPipeline />
        </Reveal>

        <ol className="mt-20 grid gap-x-10 sm:grid-cols-2 lg:mt-24 lg:grid-cols-3">
          {PRINCIPLES.map((p, i) => (
            <Reveal as="li" key={p.title} delay={(i % 3) * 0.05} className="border-t border-line py-7">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[11.5px] text-brand">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-[18px] font-semibold tracking-[-0.01em] text-ink">{p.title}</h3>
              </div>
              <p className="mt-3 text-[14.5px] leading-[1.65] text-muted">{p.body}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
