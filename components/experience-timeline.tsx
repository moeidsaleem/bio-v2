"use client";

import { useState } from "react";
import { ChevronDown, Trophy, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

const experiences = [
  {
    year: "2024",
    period: "Feb 2024 - Present",
    role: "Chief Technology Officer",
    company: "Hoppers Network",
    location: "DIFC, Dubai",
    description:
      "Leading technology strategy for a unique exchange converting human data into financial products. Collaborating with Marketing, Sales, IT, UI/UX & Stakeholders to redefine processes and rethink the product architecture.",
    achievements: [
      "Redesigned the entire platform architecture for scalability",
      "Implemented AI-driven data processing pipelines",
      "Built cross-functional team collaboration framework",
    ],
    technologies: ["React", "Node.js", "AWS", "Kubernetes", "AI/ML"],
  },
  {
    year: "2021",
    period: "Aug 2021 - Dec 2023",
    role: "Head of Technology",
    company: "AllStars Digital",
    location: "DIFC, Dubai",
    description:
      "Built and led the engineering team, implemented cloud-first architecture, and scaled the platform to handle enterprise-grade workloads across the MENA region.",
    achievements: [
      "Scaled platform from 0 to 100K+ users",
      "Built and managed a team of 15+ engineers",
      "Reduced infrastructure costs by 40% through optimization",
    ],
    technologies: ["Angular", "NestJS", "GCP", "Docker", "PostgreSQL"],
  },
  {
    year: "2020",
    period: "Aug 2020 - Jul 2021",
    role: "Chief Technology Officer",
    company: "Searchie.ai",
    location: "Remote",
    description:
      "Led the technical vision for an AI-powered recruitment platform, collaborating with creative and development teams on execution at the most senior level.",
    achievements: [
      "Built AI-powered candidate matching engine",
      "Architected microservices-based platform",
      "Launched product in 3 markets simultaneously",
    ],
    technologies: ["React", "Python", "TensorFlow", "AWS", "MongoDB"],
  },
  {
    year: "2020",
    period: "Jan 2020 - Aug 2020",
    role: "Cloud Infrastructure Specialist",
    company: "Dubai Municipality",
    location: "Dubai, UAE",
    description:
      "Solved highly complex on-premise Kubernetes, Terraform, GitLab CE, Docker & Ansible challenges along with maintenance, delivery & scaling of government infrastructure.",
    achievements: [
      "Migrated legacy systems to containerized architecture",
      "Implemented GitOps workflow for 50+ services",
      "Achieved 99.99% uptime on critical government services",
    ],
    technologies: ["Kubernetes", "Terraform", "GitLab CI", "Docker", "Ansible"],
  },
  {
    year: "2018",
    period: "2018 - 2019",
    role: "Senior Full Stack Engineer",
    company: "Mashreq Bank",
    location: "Dubai, UAE",
    description:
      "Developed Mashreq Neo - Award-winning MENA region branchless banking app. Also built Chat Banking features and managed Azure Kubernetes Services for the fintech division.",
    achievements: [
      "Built Mashreq Neo - award-winning branchless banking app",
      "Developed AI-powered Chat Banking feature",
      "Managed AKS clusters serving millions of transactions",
    ],
    technologies: ["Angular", "Node.js", "Azure", "AKS", "MongoDB"],
  },
  {
    year: "2015",
    period: "2015 - 2018",
    role: "Team Lead",
    company: "Atrix Digital Solutions",
    location: "Pakistan",
    description:
      "Delivered 300+ projects for clients worldwide using cross-platform technologies. Managed a team of 25 developers and designers.",
    achievements: [
      "Delivered 300+ projects across web, mobile, and IoT",
      "Grew team from 5 to 25 developers",
      "Established client partnerships across 15 countries",
    ],
    technologies: ["React", "React Native", "Node.js", "Firebase", "AWS"],
  },
];

const education = {
  year: "2014",
  period: "2014 - 2018",
  degree: "BSc Software Engineering",
  institution: "COMSATS University",
};

export function ExperienceTimeline() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <section className="py-24">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-mono text-[hsl(var(--primary))] uppercase tracking-wider">
            Timeline
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-[hsl(var(--foreground))]">
            Career Journey
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Line */}
          <div className="absolute left-[18px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-[hsl(var(--primary))] via-[hsl(var(--primary))]/50 to-transparent" />

          {/* Experience Items */}
          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <div key={index} className="relative pl-12">
                {/* Dot */}
                <div className="absolute left-[10px] top-8 w-[18px] h-[18px] rounded-full bg-[hsl(var(--background))] border-[3px] border-[hsl(var(--primary))]" />

                {/* Card */}
                <div
                  className={cn(
                    "p-6 rounded-2xl bg-[hsl(var(--card))] border border-[hsl(var(--border))] transition-all cursor-pointer",
                    expandedIndex === index && "border-[hsl(var(--primary))]/30"
                  )}
                  onClick={() =>
                    setExpandedIndex(expandedIndex === index ? null : index)
                  }
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-sm font-mono text-[hsl(var(--muted-foreground))]">
                          {exp.period}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-[hsl(var(--foreground))]">
                        {exp.role}
                      </h3>
                      <p className="text-[hsl(var(--primary))] font-medium">
                        {exp.company}
                        <span className="text-[hsl(var(--muted-foreground))] font-normal">
                          {" "}
                          / {exp.location}
                        </span>
                      </p>
                    </div>
                    <ChevronDown
                      size={20}
                      className={cn(
                        "text-[hsl(var(--muted-foreground))] transition-transform shrink-0",
                        expandedIndex === index && "rotate-180"
                      )}
                    />
                  </div>

                  {/* Expanded Content */}
                  {expandedIndex === index && (
                    <div className="mt-6 space-y-6 animate-in fade-in slide-in-from-top-2 duration-200">
                      <p className="text-[hsl(var(--muted-foreground))] leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Achievements */}
                      <div>
                        <div className="flex items-center gap-2 mb-3 text-sm font-semibold text-[hsl(var(--foreground))]">
                          <Trophy size={16} className="text-[hsl(var(--primary))]" />
                          Key Achievements
                        </div>
                        <ul className="space-y-2">
                          {exp.achievements.map((achievement, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2 text-sm text-[hsl(var(--muted-foreground))]"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--primary))] mt-2 shrink-0" />
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies */}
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
                  )}
                </div>
              </div>
            ))}

            {/* Education */}
            <div className="relative pl-12">
              {/* Dot */}
              <div className="absolute left-[10px] top-8 w-[18px] h-[18px] rounded-full bg-[hsl(var(--background))] border-[3px] border-[hsl(var(--muted-foreground))]" />

              {/* Card */}
              <div className="p-6 rounded-2xl bg-[hsl(var(--card))] border border-[hsl(var(--border))]">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-sm font-mono text-[hsl(var(--muted-foreground))]">
                    {education.period}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-[hsl(var(--foreground))] flex items-center gap-2">
                  <GraduationCap size={20} className="text-[hsl(var(--primary))]" />
                  {education.degree}
                </h3>
                <p className="text-[hsl(var(--muted-foreground))]">
                  {education.institution}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
