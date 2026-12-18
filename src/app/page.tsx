import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Industries } from "@/components/Industries";
import { LeadGeneration } from "@/components/LeadGeneration";
import { MediaBuying } from "@/components/MediaBuying";
import { Navbar } from "@/components/Navbar";
import { Partnerships } from "@/components/Partnerships";
import { Services } from "@/components/Services";
import { TrustStrip } from "@/components/TrustStrip";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <About />
        <Services />
        <Industries />
        <MediaBuying />
        <LeadGeneration />
        <Partnerships />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
