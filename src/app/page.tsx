import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AmenitiesSection } from "@/components/sections/AmenitiesSection";
import { FloorPlanSection } from "@/components/sections/FloorPlanSection";
import { LocationSection } from "@/components/sections/LocationSection";
import { ShowcaseSection } from "@/components/sections/ShowcaseSection";
import { LuxoraGreensSection } from "@/components/sections/LuxoraGreensSection";
import { CTASection } from "@/components/sections/CTASection";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Navbar />
      <HeroSection />
      <AmenitiesSection />
      <FloorPlanSection />
      <LocationSection />
      <ShowcaseSection />
      <LuxoraGreensSection />
      <CTASection />
      <Footer />
    </main>
  );
}
