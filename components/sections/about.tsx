import Image from "next/image";
import Link from "next/link";
import { MapPin, Briefcase, GraduationCap, ArrowRight } from "lucide-react";

const highlights = [
  { icon: MapPin, text: "Dubai, UAE" },
  { icon: Briefcase, text: "CTO @ Hoppers Network (DIFC)" },
  { icon: GraduationCap, text: "BSc Software Engineering, COMSATS" },
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1fr,1.2fr] gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="/assets/images/moeid-new.png"
                alt="Moeid Saleem Khan - CTO and Cloud Architect"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-[hsl(var(--primary))]/20 rounded-2xl" />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[hsl(var(--primary))]/10 rounded-2xl -z-10" />
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-[hsl(var(--primary))]/5 rounded-xl -z-10" />
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div>
              <span className="text-sm font-mono text-[hsl(var(--primary))] uppercase tracking-wider">
                About Me
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-[hsl(var(--foreground))] leading-tight">
                Building the Future,
                <br />
                <span className="gradient-text">One System at a Time</span>
              </h2>
            </div>

            <p className="text-lg text-[hsl(var(--muted-foreground))] leading-relaxed">
              A hands-on CTO with 15+ years of expertise in Enterprise Software
              Development, Cloud Architecture, and Agile Project Management.
              Based in Dubai, UAE, I help startups and enterprises build, audit,
              and scale their technology infrastructure.
            </p>

            {/* Highlights */}
            <div className="space-y-3">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 text-[hsl(var(--muted-foreground))]"
                >
                  <item.icon
                    size={18}
                    className="text-[hsl(var(--primary))]"
                  />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>

            {/* Tagline */}
            <div className="flex items-center gap-4 text-lg font-semibold text-[hsl(var(--foreground))]">
              <span>Develop</span>
              <span className="w-2 h-2 rounded-full bg-[hsl(var(--primary))]" />
              <span>Audit</span>
              <span className="w-2 h-2 rounded-full bg-[hsl(var(--primary))]" />
              <span>Scale</span>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="https://calendly.com/moeidsaleemkhan/misk-mentorship-session"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[hsl(var(--primary-foreground))] bg-[hsl(var(--primary))] rounded-full hover:opacity-90 transition-all"
              >
                Book a Call
              </a>
              <Link
                href="/experience"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[hsl(var(--primary))] hover:gap-3 transition-all"
              >
                View Resume
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
