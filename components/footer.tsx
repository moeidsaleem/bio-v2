import Link from "next/link";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";

const socialLinks = [
  {
    href: "https://linkedin.com/in/moeidsaleem",
    icon: Linkedin,
    label: "LinkedIn",
  },
  {
    href: "https://github.com/moeidsaleem",
    icon: Github,
    label: "GitHub",
  },
  {
    href: "https://twitter.com/moeidsaleem",
    icon: Twitter,
    label: "Twitter",
  },
  {
    href: "mailto:moeidsaleem@gmail.com",
    icon: Mail,
    label: "Email",
  },
];

const footerLinks = [
  { href: "/experience", label: "Experience" },
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-[hsl(var(--border))] bg-[hsl(var(--card))]">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link
              href="/"
              className="text-xl font-bold text-[hsl(var(--foreground))]"
            >
              Moeid Saleem Khan
            </Link>
            <p className="text-[hsl(var(--muted-foreground))] text-sm leading-relaxed max-w-xs">
              CTO & Cloud Architect based in Dubai, UAE. Building scalable
              technology solutions for startups and enterprises.
            </p>
            <div className="flex items-center gap-4 pt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))] hover:bg-[hsl(var(--muted))] rounded-lg transition-all"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
              Quick Links
            </h4>
            <nav className="flex flex-col gap-3">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
              Get in Touch
            </h4>
            <div className="space-y-3 text-sm">
              <p className="text-[hsl(var(--muted-foreground))]">
                <span className="block text-[hsl(var(--foreground))] font-medium">
                  Email
                </span>
                <a
                  href="mailto:moeidsaleem@gmail.com"
                  className="hover:text-[hsl(var(--primary))] transition-colors"
                >
                  moeidsaleem@gmail.com
                </a>
              </p>
              <p className="text-[hsl(var(--muted-foreground))]">
                <span className="block text-[hsl(var(--foreground))] font-medium">
                  Phone
                </span>
                <a
                  href="tel:+971589595029"
                  className="hover:text-[hsl(var(--primary))] transition-colors"
                >
                  +971 589 595 029
                </a>
              </p>
              <p className="text-[hsl(var(--muted-foreground))]">
                <span className="block text-[hsl(var(--foreground))] font-medium">
                  Location
                </span>
                DIFC, Dubai, UAE
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[hsl(var(--border))]">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[hsl(var(--muted-foreground))]">
              {new Date().getFullYear()} Moeid Saleem Khan. All rights reserved.
            </p>
            <p className="text-xs text-[hsl(var(--muted-foreground))]">
              Built with Next.js & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
