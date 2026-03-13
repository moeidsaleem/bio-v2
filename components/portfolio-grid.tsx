"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = ["All", "CTO", "Architecture", "Development", "Infrastructure"];

const projects = [
  {
    image: "/assets/images/companies/searchie.png",
    title: "Searchie.ai",
    description:
      "AI-powered recruitment platform that uses machine learning to match candidates with opportunities. Led the entire technical vision and team.",
    category: "CTO",
    technologies: ["React", "Python", "AWS", "AI/ML"],
  },
  {
    image: "/assets/images/companies/streamlane.PNG",
    title: "Streamlane",
    description:
      "Garage automation platform for the UAE market. Designed the entire system architecture including real-time scheduling and IoT integrations.",
    category: "Architecture",
    technologies: ["Node.js", "React", "IoT", "GCP"],
  },
  {
    image: "/assets/images/companies/dubizzo.PNG",
    title: "Dubizzo",
    description:
      "XR-powered real estate platform in Dubai. Built the full stack application with virtual tour capabilities and immersive property showcases.",
    category: "Development",
    technologies: ["React", "Three.js", "Node.js", "WebXR"],
  },
  {
    image: "/assets/images/companies/bigmarker.PNG",
    title: "Big Marker",
    description:
      "Leading webinar and virtual events platform. Built backend services handling real-time video streaming and large-scale event management.",
    category: "Development",
    technologies: ["Node.js", "WebRTC", "Redis", "AWS"],
  },
  {
    image: "/assets/images/companies/test.PNG",
    title: "Test International",
    description:
      "Security technology enterprise. Built the cloud infrastructure and DevOps pipelines for highly secure, compliant systems.",
    category: "Infrastructure",
    technologies: ["Kubernetes", "Terraform", "AWS", "Docker"],
  },
  {
    image: "/assets/images/companies/digitalpakistan.PNG",
    title: "Digital Pakistan",
    description:
      "National digital transformation portal. Led the development of the main platform serving millions of citizens with government services.",
    category: "Development",
    technologies: ["Angular", "Node.js", "PostgreSQL", "Docker"],
  },
];

export function PortfolioGrid() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2.5 text-sm font-medium rounded-full transition-all",
                activeCategory === category
                  ? "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]"
                  : "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] bg-[hsl(var(--card))] border border-[hsl(var(--border))] hover:border-[hsl(var(--primary))]/30"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <div
              key={index}
              className="group rounded-2xl overflow-hidden bg-[hsl(var(--card))] border border-[hsl(var(--border))] hover:border-[hsl(var(--primary))]/30 transition-all"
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
                <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--card))] via-transparent to-transparent" />
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 text-xs font-semibold text-[hsl(var(--primary))] bg-[hsl(var(--background))]/90 backdrop-blur-sm rounded-full">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="text-xl font-semibold text-[hsl(var(--foreground))] group-hover:text-[hsl(var(--primary))] transition-colors">
                    {project.title}
                  </h3>
                  <ExternalLink
                    size={18}
                    className="text-[hsl(var(--muted-foreground))] opacity-0 group-hover:opacity-100 transition-opacity shrink-0 mt-1"
                  />
                </div>
                <p className="text-[hsl(var(--muted-foreground))] text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-medium text-[hsl(var(--muted-foreground))] bg-[hsl(var(--muted))] rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
