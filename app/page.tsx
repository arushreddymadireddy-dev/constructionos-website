import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { Features } from "@/components/Features";
import { HowItWorks } from "@/components/HowItWorks";
import { Pricing } from "@/components/Pricing";
import { FAQ } from "@/components/FAQ";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { SectionDivider } from "@/components/SectionDivider";
import { ScrollProgress } from "@/components/ScrollProgress";

export default function Home() {
  return (
    <main>
      <ScrollProgress />
      <Nav />
      <Hero />
      <SectionDivider from="#0c0f16" to="#f8f7f4" />
      <Problem />
      <Features />
      <HowItWorks />
      <SectionDivider from="#f8f7f4" to="#0c0f16" />
      <Pricing />
      <SectionDivider from="#0c0f16" to="#ffffff" />
      <FAQ />
      <FinalCta />
      <SectionDivider from="#f8f7f4" to="#0c0f16" />
      <Footer />
    </main>
  );
}
