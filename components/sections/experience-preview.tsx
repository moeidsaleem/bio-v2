import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

const experiences = [
  {
    period: "2024 - Present",
    role: "Chief Technology Officer",
    company: "Hoppers Network",
    location: "DIFC, Dubai",
    description:
      "Leading technology strategy for a unique exchange converting human data into financial products.",
    technologies: ["React", "Node.js", "AWS", "Kubernetes"],
  },
  {
    period: "2021 - 2023",
    role: "Head of Technology",
    company: "AllStars Digital",
    location: "DIFC, Dubai",
    description:
      "Built and led the engineering team, scaled platform to 100K+ users.",
    technologies: ["Angular", "NestJS", "GCP", "Docker"],
  },
  {
    period: "2020 - 2021",
    role: "Chief Technology Officer",
    company: "Searchie.ai",
    location: "Remote",
    description:
      "Led technical vision for AI-powered recruitment platform across 3 markets.",
    technologies: ["React", "Python", "TensorFlow", "AWS"],
  },
];

export function ExperiencePreview() {
  return (
    <section className="py-24 lg:py-32 bg-[hsl(var(--card))]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
          <div>
            <span className="text-sm font-mono text-[hsl(var(--primary))] uppercase tracking-wider">
              Career
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-[hsl(var(--foreground))]">
              Experience
            </h2>
          </div>
          <Link
            href="/experience"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[hsl(var(--primary))] hover:gap-3 transition-all"
          >
            View Full Resume
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Experience List */}
        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="group relative p-6 sm:p-8 rounded-2xl bg-[hsl(var(--background))] border border-[hsl(var(--border))] hover:border-[hsl(var(--primary))]/30 transition-all"
            >
              <div className="grid sm:grid-cols-[200px,1fr] gap-6">
                {/* Period */}
                <div className="text-sm font-mono text-[hsl(var(--muted-foreground))]">
                  {exp.period}
                </div>

                {/* Details */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-[hsl(var(--foreground))] group-hover:text-[hsl(var(--primary))] transition-colors flex items-center gap-2">
                      {exp.role}
                      <ExternalLink
                        size={14}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </h3>
                    <p className="text-[hsl(var(--primary))] font-medium">
                      {exp.company}
                      <span className="text-[hsl(var(--muted-foreground))] font-normal">
                        {" "}
                        / {exp.location}
                      </span>
                    </p>
                  </div>
                  <p className="text-[hsl(var(--muted-foreground))] leading-relaxed">
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-medium text-[hsl(var(--primary))] bg-[hsl(var(--primary))]/10 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
