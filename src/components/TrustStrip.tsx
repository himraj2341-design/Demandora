import { Fingerprint, Gauge, Layers3, LineChart, ShieldCheck, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";

interface Capability {
  icon: LucideIcon;
  title: string;
  detail: string;
}

const CAPABILITIES: Capability[] = [
  { icon: ShieldCheck, title: "Consent-first capture", detail: "TCPA-conscious language, timestamped records" },
  { icon: Gauge, title: "Real-time delivery", detail: "Ping/post, direct post, and API integrations" },
  { icon: LineChart, title: "Source transparency", detail: "Reporting down to sub-ID and creative" },
  { icon: Fingerprint, title: "Fraud screening", detail: "Duplicate, velocity, and validity checks" },
  { icon: Users, title: "First-party audiences", detail: "Permission-based, owned email files" },
  { icon: Layers3, title: "Multi-channel reach", detail: "Email, native, search, social, display" },
];

export function TrustStrip() {
  return (
    <section aria-label="Core capabilities" className="mt-20 border-y border-line bg-white sm:mt-24">
      <Container>
        <div className="flex flex-col gap-6 py-8 lg:flex-row lg:items-center lg:gap-10 lg:py-7">
          <p className="shrink-0 font-mono text-[11px] uppercase leading-relaxed tracking-[0.16em] text-muted lg:w-44">
            How every program
            <br className="hidden lg:block" /> is built
          </p>
          <ul className="grid flex-1 grid-cols-1 gap-x-8 gap-y-5 min-[430px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 xl:gap-x-6">
            {CAPABILITIES.map(({ icon: Icon, title, detail }) => (
              <li key={title} className="flex gap-3 xl:flex-col xl:gap-2.5">
                <Icon className="mt-0.5 size-[18px] shrink-0 text-brand" strokeWidth={1.75} aria-hidden />
                <div>
                  <p className="text-[13.5px] font-medium text-ink">{title}</p>
                  <p className="mt-0.5 text-[12.5px] leading-snug text-muted">{detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
