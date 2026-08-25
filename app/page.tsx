import { DemoPreview } from "@/components/landing/DemoPreview";
import { FinalCta } from "@/components/landing/FinalCta";
import { ForCouples } from "@/components/landing/ForCouples";
import { ForVenues } from "@/components/landing/ForVenues";
import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <ForVenues />
        <ForCouples />
        <DemoPreview />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
