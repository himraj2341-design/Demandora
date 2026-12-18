import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ContactForm } from "@/components/contact/ContactForm";
import { CONTACT } from "@/lib/site";

const NEXT_STEPS = [
  { title: "Intro call", body: "A 30-minute conversation about your goals, verticals, and current acquisition mix." },
  { title: "Program outline", body: "Recommended channels, pricing model, acceptance criteria, and a test budget." },
  { title: "Integration & launch", body: "Delivery setup, data validation, and a controlled test with weekly reviews." },
];

export function Contact() {
  return (
    <section id="contact" className="bg-wash-contact relative mt-6 border-t border-line py-24 sm:mt-10 sm:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionLabel index="07">Contact Us</SectionLabel>
              <h2 className="mt-6 font-display text-display-lg font-semibold text-ink text-balance">
                Tell us what growth looks like for you.
              </h2>
              <p className="mt-5 text-[16.5px] leading-[1.7] text-muted">
                Whether you are launching a new product, entering new states, or looking to lower
                acquisition cost on an existing program, our partnerships team will respond within
                one business day.
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <ol className="mt-10 space-y-0">
                {NEXT_STEPS.map((s, i) => (
                  <li key={s.title} className="relative grid grid-cols-[2rem_1fr] gap-x-4 pb-7 last:pb-0">
                    {i < NEXT_STEPS.length - 1 && (
                      <span aria-hidden className="absolute bottom-0 left-[15px] top-9 w-px bg-line-strong" />
                    )}
                    <span className="flex size-8 items-center justify-center rounded-full border border-line-strong bg-white font-mono text-[11px] text-ink">
                      {i + 1}
                    </span>
                    <div className="pt-1">
                      <p className="text-[15px] font-medium text-ink">{s.title}</p>
                      <p className="mt-1 text-[14px] leading-[1.6] text-muted">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal delay={0.1}>
              <dl className="mt-10 grid gap-x-6 gap-y-5 border-t border-line pt-8 min-[430px]:grid-cols-2">
                {[
                  { icon: Mail, label: "Partnerships", value: CONTACT.partnerships, href: `mailto:${CONTACT.partnerships}` },
                  { icon: Phone, label: "Phone", value: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/[^\d+]/g, "")}` },
                  { icon: MapPin, label: "Office", value: CONTACT.location },
                  { icon: Clock, label: "Hours", value: CONTACT.hours },
                ].map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex gap-3">
                    <Icon className="mt-0.5 size-4 shrink-0 text-brand" strokeWidth={1.75} aria-hidden />
                    <div className="min-w-0">
                      <dt className="text-[12px] text-muted">{label}</dt>
                      <dd className="mt-0.5 break-words text-[14px] text-ink">
                        {href ? (
                          <a href={href} className="underline-offset-4 hover:text-brand hover:underline">
                            {value}
                          </a>
                        ) : (
                          value
                        )}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal y={28} delay={0.08} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
