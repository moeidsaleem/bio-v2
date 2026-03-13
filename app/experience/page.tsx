import { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { SkillsSection } from "@/components/skills-section";
import { CTASection } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Experience & Career Journey | Moeid Saleem Khan",
  description:
    "Explore Moeid Saleem Khan's career journey: From Full Stack Engineer to CTO, spanning 15+ years across Dubai Municipality, Mashreq Bank, Searchie, AllStars Digital, and Hoppers Network.",
};

const stats = [
  { number: "15+", label: "Years of Experience" },
  { number: "300+", label: "Projects Delivered" },
  { number: "8+", label: "Startups Scaled" },
  { number: "25+", label: "Team Members Led" },
];

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        tag="Career"
        title="Experience &"
        titleHighlight="Journey"
        description="15+ years of building, leading, and scaling technology teams and products across enterprises and startups."
      />

      {/* Stats */}
      <section className="py-16 bg-[hsl(var(--card))]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-2xl bg-[hsl(var(--background))] border border-[hsl(var(--border))]"
              >
                <div className="text-4xl font-bold text-[hsl(var(--foreground))] mb-1">
                  {stat.number}
                </div>
                <div className="text-sm text-[hsl(var(--muted-foreground))]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ExperienceTimeline />
      <SkillsSection />
      <CTASection />
    </>
  );
}
