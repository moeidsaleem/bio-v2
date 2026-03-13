const skillCategories = [
  {
    title: "Frontend",
    skills: ["React", "Angular", "TypeScript", "Next.js", "Vue.js", "Tailwind CSS"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express", "NestJS", "GraphQL", "Python", "REST APIs"],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "MongoDB", "Redis", "Firebase", "Cassandra", "DynamoDB"],
  },
  {
    title: "DevOps & Cloud",
    skills: ["AWS", "GCP", "Azure", "Docker", "Kubernetes", "Terraform", "Jenkins", "GitLab CI"],
  },
  {
    title: "Mobile",
    skills: ["React Native", "Flutter", "iOS", "Android", "PWA"],
  },
  {
    title: "Other",
    skills: ["Agile/Scrum", "WebRTC", "Blockchain", "AI/ML", "Linux", "Microservices"],
  },
];

export function SkillsSection() {
  return (
    <section className="py-24 bg-[hsl(var(--card))]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-mono text-[hsl(var(--primary))] uppercase tracking-wider">
            Tech Stack
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-[hsl(var(--foreground))]">
            Technologies I Work With
          </h2>
          <p className="mt-4 text-lg text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto">
            Battle-tested tools and frameworks I use to build world-class products
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="space-y-4">
              <h3 className="text-sm font-mono text-[hsl(var(--primary))] uppercase tracking-wider">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 text-sm font-medium text-[hsl(var(--muted-foreground))] bg-[hsl(var(--background))] border border-[hsl(var(--border))] rounded-full hover:border-[hsl(var(--primary))]/50 hover:text-[hsl(var(--primary))] transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
