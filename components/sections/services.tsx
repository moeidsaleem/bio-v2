import Link from "next/link";
import { Cloud, Code, Smartphone, Server, Rocket, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Cloud,
    title: "Cloud Infrastructure",
    description:
      "Kubernetes clusters, DevOps pipelines, AWS/GCP/Azure cloud management and scalable service deployment.",
    tags: ["AWS", "Kubernetes", "Docker", "Terraform"],
  },
  {
    icon: Code,
    title: "Web Development",
    description:
      "Modern, performant web applications built with cutting-edge frameworks and best practices.",
    tags: ["React", "Next.js", "TypeScript", "Node.js"],
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description:
      "Cross-platform mobile apps focused on performance, UX, and seamless native experiences.",
    tags: ["React Native", "Flutter", "iOS", "Android"],
  },
  {
    icon: Server,
    title: "System Architecture",
    description:
      "Complete product architecture design with optimal technology stack selection per industry standards.",
    tags: ["Microservices", "GraphQL", "Event-Driven"],
  },
  {
    icon: Rocket,
    title: "Fractional CTO",
    description:
      "Part-time CTO leadership for startups. 90-day scale-up programs covering team, product, and infrastructure.",
    tags: ["Strategy", "Agile", "Team Building"],
  },
];

export function ServicesSection() {
  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-mono text-[hsl(var(--primary))] uppercase tracking-wider">
            What I Do
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-[hsl(var(--foreground))]">
            Services & Expertise
          </h2>
          <p className="mt-4 text-lg text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto">
            End-to-end technology solutions for startups and enterprises
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl bg-[hsl(var(--card))] border border-[hsl(var(--border))] hover:border-[hsl(var(--primary))]/30 transition-all hover:-translate-y-1"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[hsl(var(--primary))]/10 text-[hsl(var(--primary))] mb-6 group-hover:bg-[hsl(var(--primary))] group-hover:text-[hsl(var(--primary-foreground))] transition-all">
                <service.icon size={24} />
              </div>
              <h3 className="text-xl font-semibold text-[hsl(var(--foreground))] mb-3">
                {service.title}
              </h3>
              <p className="text-[hsl(var(--muted-foreground))] leading-relaxed mb-6">
                {service.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-medium text-[hsl(var(--muted-foreground))] bg-[hsl(var(--muted))] rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[hsl(var(--foreground))] border border-[hsl(var(--border))] rounded-full hover:bg-[hsl(var(--muted))] hover:border-[hsl(var(--primary))]/30 transition-all"
          >
            View All Services
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
