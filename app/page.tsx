import { HeroSection } from "@/components/sections/hero";
import { AboutSection } from "@/components/sections/about";
import { ExperiencePreview } from "@/components/sections/experience-preview";
import { ServicesSection } from "@/components/sections/services";
import { WorkPreview } from "@/components/sections/work-preview";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { CTASection } from "@/components/sections/cta";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ExperiencePreview />
      <ServicesSection />
      <WorkPreview />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
