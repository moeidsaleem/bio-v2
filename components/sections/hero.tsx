"use client";

import { useEffect, useState } from "react";
import { ArrowDown, Github, Linkedin, Twitter } from "lucide-react";
import Link from "next/link";

const roles = [
  "Chief Technology Officer",
  "Cloud Architect",
  "Enterprise Software Developer",
  "Startup Advisor",
  "Kubernetes Expert",
];

const socialLinks = [
  { href: "https://github.com/moeidsaleem", icon: Github, label: "GitHub" },
  { href: "https://linkedin.com/in/moeidsaleem", icon: Linkedin, label: "LinkedIn" },
  { href: "https://twitter.com/moeidsaleem", icon: Twitter, label: "Twitter" },
];

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < currentRole.length) {
            setDisplayText(currentRole.slice(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(displayText.slice(0, -1));
          } else {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 20% 50%, hsl(var(--primary) / 0.08) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, hsl(var(--primary) / 0.05) 0%, transparent 40%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-32">
        <div className="grid lg:grid-cols-[1.2fr,1fr] gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[hsl(var(--primary))]/10 border border-[hsl(var(--primary))]/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-sm font-medium text-[hsl(var(--primary))]">
                Available for Consulting
              </span>
            </div>

            {/* Name */}
            <div className="space-y-2">
              <p className="text-[hsl(var(--muted-foreground))] text-lg tracking-wide">
                Hello, I&apos;m
              </p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[hsl(var(--foreground))] leading-[1.1]">
                Moeid Saleem
                <br />
                <span className="gradient-text">Khan</span>
              </h1>
            </div>

            {/* Role Typewriter */}
            <div className="h-8">
              <p className="text-xl text-[hsl(var(--muted-foreground))] font-mono">
                {displayText}
                <span className="animate-pulse text-[hsl(var(--primary))]">|</span>
              </p>
            </div>

            {/* Description */}
            <p className="text-lg text-[hsl(var(--muted-foreground))] max-w-lg leading-relaxed">
              A hands-on CTO with 15+ years of expertise in Enterprise Software
              Development, Cloud Architecture, and Agile Project Management. Based
              in Dubai, UAE.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[hsl(var(--primary-foreground))] bg-[hsl(var(--primary))] rounded-full hover:opacity-90 transition-all hover:shadow-lg hover:shadow-[hsl(var(--primary))]/25"
              >
                Get in Touch
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[hsl(var(--foreground))] border border-[hsl(var(--border))] rounded-full hover:bg-[hsl(var(--muted))] transition-all"
              >
                View My Work
              </Link>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 pt-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))] bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-lg hover:border-[hsl(var(--primary))]/50 transition-all"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="hidden lg:block">
            <div className="grid grid-cols-2 gap-6">
              <StatCard number="15+" label="Years Experience" />
              <StatCard number="300+" label="Projects Delivered" />
              <StatCard number="8+" label="Startups Scaled" />
              <StatCard number="25+" label="Team Members Led" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))] transition-colors"
        >
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <ArrowDown size={20} className="animate-bounce" />
        </a>
      </div>
    </section>
  );
}

function StatCard({ number, label }: { number: string; label: string }) {
  return (
    <div className="p-6 rounded-2xl bg-[hsl(var(--card))] border border-[hsl(var(--border))] hover:border-[hsl(var(--primary))]/30 transition-colors">
      <div className="text-4xl font-bold text-[hsl(var(--foreground))] mb-1">
        {number}
      </div>
      <div className="text-sm text-[hsl(var(--muted-foreground))]">{label}</div>
    </div>
  );
}
