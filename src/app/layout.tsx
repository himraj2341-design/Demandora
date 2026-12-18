import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Schibsted_Grotesk } from "next/font/google";
import { MotionProvider } from "@/components/ui/MotionProvider";
import "./globals.css";

const display = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const sans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const mono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.demandora.com"),
  title: {
    default: "Demandora — Performance Marketing & Consumer Lead Generation",
    template: "%s | Demandora",
  },
  description:
    "Demandora connects advertisers with high-intent consumers through first-party email, native advertising, performance media buying, and compliance-conscious lead generation for lending, insurance, and financial services.",
  openGraph: {
    title: "Demandora — Performance Marketing That Moves Business Forward",
    description:
      "Scalable, accountable customer acquisition for lenders, insurers, financial services providers, and direct-to-consumer brands.",
    type: "website",
    siteName: "Demandora",
  },
};

export const viewport: Viewport = {
  themeColor: "#F8FAFC",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable} antialiased`}
    >
      <body className="min-h-dvh">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
