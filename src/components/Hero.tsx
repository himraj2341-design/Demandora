import type { CSSProperties } from "react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { AcquisitionNetwork } from "@/components/hero/AcquisitionNetwork";

const FACTS: { term: string; detail: string }[] = [
  { term: "Channels", detail: "Email · Native · Search · Social" },
  { term: "Delivery", detail: "Ping/post, direct post & API" },
  { term: "Pricing", detail: "CPL · CPA · Revenue share" },
];

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden pb-4 pt-28 sm:pt-36 lg:pt-44">
      {/* Background: fading grid, one soft wash of brand color, and fine contour arcs behind the visual */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_75%_55%_at_50%_0%,black_25%,transparent_75%)]" />
        <div className="absolute -top-48 right-[-12%] h-[640px] w-[820px] rounded-full bg-[radial-gradient(closest-side,rgb(49_92_253/0.11),transparent)]" />
        <div className="absolute left-[-18%] top-[38%] h-[460px] w-[600px] rounded-full bg-[radial-gradient(closest-side,rgb(19_184_166/0.07),transparent)]" />
        <svg className="absolute right-[-260px] top-[40px] hidden h-[900px] w-[900px] text-brand lg:block" viewBox="0 0 900 900" fill="none">
          {[160, 240, 320, 400].map((r, i) => (
            <circle key={r} cx="450" cy="450" r={r} stroke="currentColor" strokeOpacity={0.09 - i * 0.015} strokeDasharray={i % 2 ? "2 6" : undefined} />
          ))}
        </svg>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-canvas" />
      </div>

      <Container>
        <div className="grid items-center gap-14 xl:grid-cols-12 xl:gap-10">
          <div className="xl:col-span-6">
            <div className="animate-rise" style={{ "--rise-delay": "0ms" } as CSSProperties}>
              <p className="inline-flex items-center gap-3 rounded-full border border-line bg-white/80 py-1 pl-1 pr-4 text-[12.5px] text-ink-2 shadow-soft backdrop-blur">
                <span className="rounded-full bg-ink px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white">
                  Performance · Lead Gen
                </span>
                <span className="hidden min-[400px]:inline">Lending, insurance &amp; financial services</span>
              </p>
            </div>
            <div className="animate-rise" style={{ "--rise-delay": "60ms" } as CSSProperties}>
              <h1 className="mt-8 font-display text-display-xl font-semibold text-ink text-balance">
                Performance Marketing That{" "}
                <span className="bg-[linear-gradient(100deg,#101828_0%,#2449E0_55%,#315CFD_100%)] bg-clip-text text-transparent">
                  Moves Business Forward.
                </span>
              </h1>
            </div>
            <div className="animate-rise" style={{ "--rise-delay": "120ms" } as CSSProperties}>
              <p className="mt-7 max-w-[34rem] text-[17px] leading-[1.7] text-ink-2 sm:text-[18px]">
                Demandora connects advertisers with consumers who are actively looking for what they
                offer — reaching them through owned email audiences, native placements, and paid
                media, then qualifying and delivering every lead against the standards your business
                is measured on.
              </p>
            </div>
            <div className="animate-rise" style={{ "--rise-delay": "180ms" } as CSSProperties}>
              <div className="mt-9 flex flex-col gap-3 min-[430px]:flex-row">
                <ButtonLink href="#services" arrow>
                  Explore Our Solutions
                </ButtonLink>
                <ButtonLink href="#contact" variant="secondary">
                  Become a Partner
                </ButtonLink>
              </div>
            </div>
            <div className="animate-rise" style={{ "--rise-delay": "240ms" } as CSSProperties}>
              <dl className="mt-12 grid max-w-[36rem] grid-cols-1 gap-y-4 border-t border-line pt-6 sm:grid-cols-3 sm:gap-x-6">
                {FACTS.map((f) => (
                  <div key={f.term} className="flex items-baseline justify-between gap-4 sm:block">
                    <dt className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-subtle">{f.term}</dt>
                    <dd className="text-right text-[13.5px] leading-snug text-ink-2 sm:mt-1.5 sm:text-left">{f.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="animate-rise mx-auto w-full max-w-[640px] xl:col-span-6 xl:max-w-none xl:pl-6" style={{ "--rise-delay": "150ms" } as CSSProperties}>
            <AcquisitionNetwork />
          </div>
        </div>

      </Container>
    </section>
  );
}
