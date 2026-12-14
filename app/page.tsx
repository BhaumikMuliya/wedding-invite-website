import { AmbientParticles } from "@/src/components/AmbientParticles";
import { PaperWatermarks, ScrollProgressThread } from "@/src/components/TraditionalMotifs";
import { HeroSection } from "@/src/components/HeroSection";
import { FunctionsCarousel } from "@/src/components/FunctionsCarousel";
import { VenueSection } from "@/src/components/VenueSection";
import { ScrollRoot } from "@/src/components/ScrollRoot";

export default function Home() {
  return (
    <ScrollRoot className="paper-backdrop">
      <ScrollProgressThread />
      <AmbientParticles />

      {/* Mobile-first: full-bleed 100vw on phones, edge to edge on desktop */}
      <main className="relative z-20 min-h-screen w-full paper-texture overflow-x-hidden">
        <PaperWatermarks />

        <HeroSection />
        <FunctionsCarousel />
        <VenueSection />
      </main>
    </ScrollRoot>
  );
}
