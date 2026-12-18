import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { IndustryExplorer } from "@/components/industries/IndustryExplorer";

export function Industries() {
  return (
    <section id="industries" className="bg-wash-blue relative isolate overflow-hidden border-t border-line py-24 sm:py-32">
      {/* Oversized outlined word as a quiet section signature */}
      <p
        aria-hidden
        className="pointer-events-none absolute -right-6 top-10 -z-10 hidden select-none font-display text-[180px] font-bold leading-none tracking-[-0.05em] text-transparent [-webkit-text-stroke:1px_rgb(49_92_253/0.12)] lg:block"
      >
        Verticals
      </p>
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <Reveal className="lg:col-span-7">
            <SectionLabel index="03">Industries We Serve</SectionLabel>
            <h2 className="mt-6 font-display text-display-lg font-semibold text-ink text-balance">
              Built for categories where trust is the product.
            </h2>
          </Reveal>
          <Reveal delay={0.06} className="lg:col-span-5">
            <p className="text-[16.5px] leading-[1.7] text-muted">
              We focus on a short list of high-consideration verticals. Depth in each one means we
              understand the eligibility rules, regulatory context, and buying cycles that determine
              whether a consumer becomes a customer.
            </p>
          </Reveal>
        </div>
        <Reveal y={24} className="mt-14 sm:mt-16">
          <IndustryExplorer />
        </Reveal>
      </Container>
    </section>
  );
}
