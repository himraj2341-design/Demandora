import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";
import { CONTACT, COPYRIGHT_YEAR, NAV_ITEMS } from "@/lib/site";

const SERVICES = [
  "First-Party Email Marketing",
  "Native Advertising",
  "Performance Media Buying",
  "Consumer Lead Generation",
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <Container>
        <div className="grid gap-12 py-16 sm:py-20 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link href="/#home" aria-label="Demandora — back to top">
              <Logo />
            </Link>
            <p className="mt-5 max-w-sm text-[14.5px] leading-[1.7] text-muted">
              Demandora is a performance marketing and consumer lead generation company helping
              lenders, insurers, financial services providers, and direct brands acquire customers
              at scale — with quality and compliance built in.
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2 lg:col-start-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">Company</p>
            <ul className="mt-5 space-y-3">
              {NAV_ITEMS.map((n) => (
                <li key={n.id}>
                  <Link href={`/#${n.id}`} className="text-[14px] text-ink-2 transition-colors hover:text-brand">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">Services</p>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((s) => (
                <li key={s}>
                  <Link href="/#services" className="text-[14px] text-ink-2 transition-colors hover:text-brand">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">Contact</p>
            <ul className="mt-5 space-y-3 text-[14px] text-ink-2">
              <li>
                <a href={`mailto:${CONTACT.partnerships}`} className="break-words transition-colors hover:text-brand">
                  {CONTACT.partnerships}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.general}`} className="break-words transition-colors hover:text-brand">
                  {CONTACT.general}
                </a>
              </li>
              <li>
                <a href={`tel:${CONTACT.phone.replace(/[^\d+]/g, "")}`} className="transition-colors hover:text-brand">
                  {CONTACT.phone}
                </a>
              </li>
              <li className="text-muted">{CONTACT.location}</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-line py-7 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {COPYRIGHT_YEAR} Demandora. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/privacy" className="transition-colors hover:text-ink">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/terms" className="transition-colors hover:text-ink">Terms of Service</Link>
            </li>
            <li>
              <Link href="/#contact" className="transition-colors hover:text-ink">Do Not Sell or Share My Info</Link>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
