import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { Footer } from "@/components/Footer";

export interface LegalSection {
  heading: string;
  body: string[];
}

interface LegalPageProps {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

export function LegalPage({ title, updated, intro, sections }: LegalPageProps) {
  return (
    <>
      <header className="border-b border-line bg-white">
        <Container className="flex h-[72px] items-center justify-between">
          <Link href="/" aria-label="Demandora home">
            <Logo />
          </Link>
          <Link href="/" className="inline-flex min-h-11 items-center gap-2 text-[14px] text-muted hover:text-ink">
            <ArrowLeft className="size-4" aria-hidden /> Back to site
          </Link>
        </Container>
      </header>
      <main className="py-16 sm:py-24">
        <Container>
          <div className="mx-auto max-w-[760px]">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Last updated {updated}</p>
          <h1 className="mt-4 font-display text-display-lg font-semibold text-ink">{title}</h1>
          <p className="mt-6 text-[17px] leading-[1.7] text-ink-2">{intro}</p>
          <div className="mt-12 space-y-10">
            {sections.map((s, i) => (
              <section key={s.heading}>
                <h2 className="font-display text-[20px] font-semibold tracking-[-0.01em] text-ink">
                  {i + 1}. {s.heading}
                </h2>
                {s.body.map((p) => (
                  <p key={p.slice(0, 32)} className="mt-3 text-[15.5px] leading-[1.75] text-muted">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
