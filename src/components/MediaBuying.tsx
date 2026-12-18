import { BarChart3, Crosshair, MousePointerClick, Network, PieChart, SlidersHorizontal } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CampaignAnalytics } from "@/components/media/CampaignAnalytics";

interface Pillar {
  icon: LucideIcon;
  title: string;
  body: string;
}

const PILLARS: Pillar[] = [
  {
    icon: Network,
    title: "Multi-channel media acquisition",
    body: "Search, social, native, programmatic, and owned email planned as one portfolio rather than isolated line items.",
  },
  {
    icon: Crosshair,
    title: "Audience targeting",
    body: "First-party signals, contextual placements, and modeled audiences focused on consumers who are actually in market.",
  },
  {
    icon: SlidersHorizontal,
    title: "Campaign optimization",
    body: "Daily bid, creative, and placement decisions driven by downstream conversion data — not clicks or impressions alone.",
  },
  {
    icon: PieChart,
    title: "Budget allocation",
    body: "Spend shifts continuously toward the channels, geographies, and dayparts delivering the strongest unit economics.",
  },
  {
    icon: BarChart3,
    title: "Performance tracking",
    body: "Server-side tracking, postback integrations, and source-level reporting your finance team can reconcile.",
  },
  {
    icon: MousePointerClick,
    title: "Conversion optimization",
    body: "Landing pages and form flows tested for completion rate and lead quality together, never one at the other’s expense.",
  },
];

export function MediaBuying() {
  return (
    <section id="media-buying" className="relative isolate overflow-hidden border-t border-line bg-white py-24 sm:py-32">
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_60%_45%_at_0%_0%,black,transparent_70%)]" />
      <div aria-hidden className="absolute -right-40 bottom-0 -z-10 h-[520px] w-[640px] rounded-full bg-[radial-gradient(closest-side,rgb(49_92_253/0.06),transparent)]" />
      <Container>
        <Reveal className="max-w-3xl">
          <SectionLabel index="04">Media Buying</SectionLabel>
          <h2 className="mt-6 font-display text-display-lg font-semibold text-ink text-balance">
            Every dollar of media, managed like it&apos;s our own.
          </h2>
          <p className="mt-5 max-w-2xl text-[16.5px] leading-[1.7] text-muted">
            Our buyers work in-house and many programs run on our own media spend, so the
            incentives are simple: find efficient demand, scale it carefully, and cut what
            doesn&apos;t perform — quickly.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-12 sm:mt-16 lg:grid-cols-12 lg:gap-14">
          <Reveal y={28} className="lg:col-span-7">
            <div className="lg:sticky lg:top-28">
              <CampaignAnalytics />
            </div>
          </Reveal>

          <ul className="grid gap-x-8 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {PILLARS.map(({ icon: Icon, title, body }, i) => (
              <Reveal as="li" key={title} delay={(i % 2) * 0.05} className="flex gap-4 border-t border-line py-6 first:border-t-0 first:pt-0 sm:[&:nth-child(2)]:border-t-0 sm:[&:nth-child(2)]:pt-0 lg:[&:nth-child(2)]:border-t lg:[&:nth-child(2)]:pt-6">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-line bg-canvas text-brand">
                  <Icon className="size-[18px]" strokeWidth={1.75} aria-hidden />
                </span>
                <div>
                  <h3 className="font-display text-[17px] font-semibold tracking-[-0.01em] text-ink">{title}</h3>
                  <p className="mt-1.5 text-[14.5px] leading-[1.6] text-muted">{body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
