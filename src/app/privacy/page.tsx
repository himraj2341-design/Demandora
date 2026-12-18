import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal/LegalPage";
import { CONTACT } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy" };

const SECTIONS: LegalSection[] = [
  {
    heading: "Information we collect",
    body: [
      "We collect information you provide directly, such as your name, business email, company, and message when you submit an inquiry through this website.",
      "We may also collect limited technical information, such as browser type, device, and pages visited, to operate and improve the website.",
    ],
  },
  {
    heading: "How we use information",
    body: [
      "We use business contact information to respond to inquiries, evaluate potential partnerships, and communicate about our services. We do not sell business contact information submitted through this website.",
    ],
  },
  {
    heading: "Sharing",
    body: [
      "We share information only with service providers that help us operate our business, when required by law, or with your consent.",
    ],
  },
  {
    heading: "Your choices and rights",
    body: [
      "Depending on your state of residence, you may have the right to access, correct, delete, or opt out of the sale or sharing of your personal information. To make a request, contact us using the details below.",
    ],
  },
  {
    heading: "Contact",
    body: [`Questions about this policy can be sent to ${CONTACT.general}.`],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 2026"
      intro="This policy explains how Demandora collects, uses, and protects information submitted through this website."
      sections={SECTIONS}
    />
  );
}
