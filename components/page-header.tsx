interface PageHeaderProps {
  tag: string;
  title: string;
  titleHighlight: string;
  description: string;
}

export function PageHeader({
  tag,
  title,
  titleHighlight,
  description,
}: PageHeaderProps) {
  return (
    <section className="pt-32 pb-16 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, hsl(var(--primary) / 0.08) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <span className="text-sm font-mono text-[hsl(var(--primary))] uppercase tracking-wider">
          {tag}
        </span>
        <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold text-[hsl(var(--foreground))] leading-tight">
          {title} <span className="gradient-text">{titleHighlight}</span>
        </h1>
        <p className="mt-6 text-lg text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto">
          {description}
        </p>
      </div>
    </section>
  );
}
