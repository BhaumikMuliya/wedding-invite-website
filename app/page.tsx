import { AmbientParticles } from "@/src/components/AmbientParticles";
import { ScrollProgressThread } from "@/src/components/TraditionalMotifs";
import { HeroSection } from "@/src/components/HeroSection";
import { FunctionsCarousel } from "@/src/components/FunctionsCarousel";
import { VenueSection } from "@/src/components/VenueSection";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full bg-[#F2EFE4] lg:py-8">
      <ScrollProgressThread />
      <AmbientParticles />

      {/* Mobile-first theater frame (375px-430px native feel, gracefully framed on 1024px+ desktop) */}
      <main className="relative z-20 mx-auto min-h-screen w-full max-w-[480px] lg:max-w-[520px] paper-texture lg:rounded-[36px] lg:border lg:border-[#2D5037]/15 lg:shadow-[0_24px_70px_-24px_rgba(45,80,55,0.22)] overflow-x-hidden">
        {/* Subtle top & bottom botanical gold-green border accent */}
        <div
          aria-hidden="true"
          className="h-1.5 w-full bg-gradient-to-r from-[#2D5037] via-[#E8A317] to-[#2D5037]"
        />

        <HeroSection />
        <FunctionsCarousel />
        <VenueSection />

        <div
          aria-hidden="true"
          className="h-1.5 w-full bg-gradient-to-r from-[#2D5037] via-[#E8A317] to-[#2D5037]"
        />
      </main>
    </div>
  );
}
