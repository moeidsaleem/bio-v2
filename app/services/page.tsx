import { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { SkillsSection } from "@/components/skills-section";
import { CTASection } from "@/components/sections/cta";
import {
  Cloud,
  Code,
  Smartphone,
  Server,
  Database,
  Rocket,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Services & Expertise | Moeid Saleem Khan - CTO & Cloud Architect",
  description:
    "Explore Moeid Saleem Khan's services: Cloud Infrastructure, Web Development, Mobile Apps, System Architecture, Backend Engineering, and Fractional CTO services in Dubai, UAE.",
};

const services = [
  {
    icon: Cloud,
    title: "Cloud Infrastructure",
    description:
      "Kubernetes clusters, DevOps pipelines, AWS/GCP/Azure cloud management and scalable service deployment. I design and implement cloud-native architectures that handle millions of requests.",
    features: [
      "Kubernetes cluster setup & management",
      "CI/CD pipeline automation",
      "Infrastructure as Code (Terraform/Pulumi)",
      "Cloud cost optimization",
      "Monitoring & alerting setup",
    ],
    tags: ["AWS", "GCP", "Azure", "Kubernetes", "Docker", "Terraform"],
  },
  {
    icon: Code,
    title: "Web Development",
    description:
      "Modern, performant web applications built with cutting-edge frameworks and best practices. From SPAs to server-rendered apps, I deliver pixel-perfect, blazing-fast experiences.",
    features: [
      "React/Angular/Vue.js SPA development",
      "Next.js & server-side rendering",
      "Progressive Web Apps (PWA)",
      "Performance optimization",
      "Accessibility & SEO",
    ],
    tags: ["React", "Angular", "Next.js", "TypeScript", "Node.js"],
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description:
      "Cross-platform mobile apps focused on performance, UX, and seamless native experiences. Build once, deploy everywhere with native-quality results.",
    features: [
      "React Native cross-platform apps",
      "Flutter development",
      "Native iOS & Android optimization",
      "App Store & Play Store deployment",
      "Push notifications & analytics",
    ],
    tags: ["React Native", "Flutter", "iOS", "Android"],
  },
  {
    icon: Server,
    title: "System Architecture",
    description:
      "Complete product architecture design with optimal technology stack selection per industry standards. I create scalable, maintainable systems that grow with your business.",
    features: [
      "Microservices architecture design",
      "Event-driven systems",
      "API design (REST & GraphQL)",
      "Database architecture",
      "Technical documentation",
    ],
    tags: ["Microservices", "GraphQL", "Event-Driven", "DDD"],
  },
  {
    icon: Database,
    title: "Backend Engineering",
    description:
      "Microservices and serverless architectures with Node.js, databases, and real-time communication. Rock-solid backends that power your applications.",
    features: [
      "RESTful & GraphQL API development",
      "Database design & optimization",
      "Real-time systems (WebSocket/WebRTC)",
      "Message queues & event streaming",
      "Security & authentication",
    ],
    tags: ["Node.js", "PostgreSQL", "MongoDB", "Redis", "RabbitMQ"],
  },
  {
    icon: Rocket,
    title: "Fractional CTO",
    description:
      "Part-time CTO leadership for startups. I offer a proven 90-day scale-up program covering team building, product strategy, and infrastructure from zero to launch.",
    features: [
      "Technology strategy & roadmap",
      "Team hiring & mentoring",
      "Agile process setup",
      "Vendor & tool selection",
      "Investor-ready tech documentation",
    ],
    tags: ["Strategy", "Agile", "Team Building", "Leadership"],
  },
];

const planPhases = [
  {
    number: "01",
    title: "Strategy & Discovery",
    description:
      "IT roadmaps, technology stack selection, system architecture design, and team assessment tailored to your business goals.",
    days: "Days 1-30",
  },
  {
    number: "02",
    title: "Build & Implement",
    description:
      "Cloud infrastructure setup, agile delivery sprints, DevOps pipelines, CI/CD automation, and team onboarding.",
    days: "Days 31-60",
  },
  {
    number: "03",
    title: "Launch & Optimize",
    description:
      "Product launch, performance optimization, monitoring setup, documentation, and handover for maximum productivity.",
    days: "Days 61-90",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        tag="What I Do"
        title="Services &"
        titleHighlight="Expertise"
        description="End-to-end technology solutions for startups and enterprises. From architecture to deployment, I help you build, scale, and optimize."
      />

      {/* Services Grid */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="p-8 rounded-2xl bg-[hsl(var(--card))] border border-[hsl(var(--border))] hover:border-[hsl(var(--primary))]/30 transition-all"
              >
                <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-[hsl(var(--primary))]/10 text-[hsl(var(--primary))] mb-6">
                  <service.icon size={28} />
                </div>
                <h3 className="text-xl font-semibold text-[hsl(var(--foreground))] mb-3">
                  {service.title}
                </h3>
                <p className="text-[hsl(var(--muted-foreground))] leading-relaxed mb-6">
                  {service.description}
                </p>
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-[hsl(var(--foreground))] mb-3">
                    What&apos;s included:
                  </h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-[hsl(var(--muted-foreground))]"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--primary))] mt-2 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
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
        </div>
      </section>

      <SkillsSection />

      {/* 90-Day Plan */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-sm font-mono text-[hsl(var(--primary))] uppercase tracking-wider">
              Transform Your Startup
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-[hsl(var(--foreground))]">
              90-Day Scale-Up Plan
            </h2>
            <p className="mt-4 text-lg text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto">
              A proven framework to take your startup from idea to fully
              operational
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {planPhases.map((phase, index) => (
              <div
                key={index}
                className="p-8 rounded-2xl bg-[hsl(var(--card))] border border-[hsl(var(--border))] hover:border-[hsl(var(--primary))]/30 transition-all text-center"
              >
                <div className="text-5xl font-bold gradient-text mb-6">
                  {phase.number}
                </div>
                <h3 className="text-xl font-semibold text-[hsl(var(--foreground))] mb-3">
                  {phase.title}
                </h3>
                <p className="text-[hsl(var(--muted-foreground))] leading-relaxed mb-6">
                  {phase.description}
                </p>
                <span className="inline-block px-4 py-2 text-sm font-semibold text-[hsl(var(--primary-foreground))] bg-[hsl(var(--primary))] rounded-full">
                  {phase.days}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a
              href="https://calendly.com/moeidsaleemkhan/consulting"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 text-sm font-semibold text-[hsl(var(--primary-foreground))] bg-[hsl(var(--primary))] rounded-full hover:opacity-90 transition-all"
            >
              Start Your 90-Day Plan
            </a>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
