import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

const projects = [
  {
    image: "/assets/images/companies/searchie.png",
    title: "Searchie.ai",
    description: "AI-powered recruitment platform",
    role: "CTO",
    tags: ["React", "Python", "AWS", "AI/ML"],
  },
  {
    image: "/assets/images/companies/streamlane.PNG",
    title: "Streamlane",
    description: "Garage automation platform for UAE",
    role: "Architecture",
    tags: ["Node.js", "React", "IoT", "GCP"],
  },
  {
    image: "/assets/images/companies/dubizzo.PNG",
    title: "Dubizzo",
    description: "XR-powered real estate platform",
    role: "Full Stack",
    tags: ["React", "Three.js", "WebXR"],
  },
];

export function WorkPreview() {
  return (
    <section className="py-24 lg:py-32 bg-[hsl(var(--card))]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
          <div>
            <span className="text-sm font-mono text-[hsl(var(--primary))] uppercase tracking-wider">
              Portfolio
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-[hsl(var(--foreground))]">
              Startups I&apos;ve Scaled
            </h2>
            <p className="mt-4 text-lg text-[hsl(var(--muted-foreground))] max-w-xl">
              From concept to production, here are some of the companies I&apos;ve helped build
            </p>
          </div>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[hsl(var(--primary))] hover:gap-3 transition-all"
          >
            View All Projects
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative rounded-2xl overflow-hidden bg-[hsl(var(--background))] border border-[hsl(var(--border))] hover:border-[hsl(var(--primary))]/30 transition-all"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--background))] via-transparent to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h3 className="text-lg font-semibold text-[hsl(var(--foreground))] group-hover:text-[hsl(var(--primary))] transition-colors">
                    {project.title}
                  </h3>
                  <ExternalLink
                    size={16}
                    className="text-[hsl(var(--muted-foreground))] opacity-0 group-hover:opacity-100 transition-opacity shrink-0 mt-1"
                  />
                </div>
                <p className="text-[hsl(var(--muted-foreground))] text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-xs font-medium text-[hsl(var(--muted-foreground))] bg-[hsl(var(--muted))] rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="px-3 py-1 text-xs font-semibold text-[hsl(var(--primary))] bg-[hsl(var(--primary))]/10 rounded-full">
                    {project.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
