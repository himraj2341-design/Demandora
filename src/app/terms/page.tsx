import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal/LegalPage";
import { CONTACT } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of Service" };

const SECTIONS: LegalSection[] = [
  {
    heading: "Use of this website",
    body: [
      "This website provides general information about Demandora and its services. You agree to use it only for lawful purposes and not to interfere with its operation.",
    ],
  },
  {
    heading: "No offer or guarantee",
    body: [
      "Content on this website is informational. Illustrative figures, dashboards, and examples are sample data and do not represent guaranteed or historical results. Any engagement is governed by a separate written agreement.",
    ],
  },
  {
    heading: "Intellectual property",
    body: [
      "The Demandora name, logo, and website content are the property of Demandora and may not be used without prior written permission.",
    ],
  },
  {
    heading: "Limitation of liability",
    body: [
      "To the fullest extent permitted by law, Demandora is not liable for any indirect or consequential damages arising from your use of this website.",
    ],
  },
  {
    heading: "Contact",
    body: [`Questions about these terms can be sent to ${CONTACT.general}.`],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="December 2026"
      intro="These terms govern your use of the Demandora website."
      sections={SECTIONS}
    />
  );
}
