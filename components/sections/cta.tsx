import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-24 lg:py-32 bg-[hsl(var(--card))] relative overflow-hidden">
      {/* Background Effects */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, hsl(var(--primary) / 0.1) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[hsl(var(--foreground))] leading-tight">
          Ready to{" "}
          <span className="gradient-text">Get Started?</span>
        </h2>
        <p className="mt-6 text-lg text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto">
          Let&apos;s discuss how I can help you build and scale your technology.
          Whether you need a CTO, cloud architecture, or a complete tech strategy.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 text-sm font-semibold text-[hsl(var(--primary-foreground))] bg-[hsl(var(--primary))] rounded-full hover:opacity-90 transition-all hover:shadow-lg hover:shadow-[hsl(var(--primary))]/25"
          >
            Get in Touch
            <ArrowRight size={16} />
          </Link>
          <a
            href="https://calendly.com/moeidsaleemkhan/misk-mentorship-session"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 text-sm font-semibold text-[hsl(var(--foreground))] border border-[hsl(var(--border))] rounded-full hover:bg-[hsl(var(--muted))] transition-all"
          >
            Schedule a Call
          </a>
        </div>
      </div>
    </section>
  );
}
