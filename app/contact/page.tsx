import { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ContactForm } from "@/components/contact-form";
import { FAQSection } from "@/components/faq-section";
import { Linkedin, Mail, Phone, MapPin, Calendar } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact | Moeid Saleem Khan - Let's Build Something Together",
  description:
    "Get in touch with Moeid Saleem Khan for CTO consulting, cloud architecture, enterprise software development, and startup technology advisory in Dubai, UAE.",
};

const contactInfo = [
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/moeidsaleem",
    href: "https://linkedin.com/in/moeidsaleem",
  },
  {
    icon: Mail,
    label: "Email",
    value: "moeidsaleem@gmail.com",
    href: "mailto:moeidsaleem@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+971 589 595 029",
    href: "tel:+971589595029",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "DIFC, Dubai, UAE",
    href: null,
  },
  {
    icon: Calendar,
    label: "Book a Call",
    value: "Schedule on Calendly",
    href: "https://calendly.com/moeidsaleemkhan/misk-mentorship-session",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        tag="Get in Touch"
        title="Let's"
        titleHighlight="Connect"
        description="Have a project in mind or want to discuss technology consulting? I'd love to hear from you."
      />

      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-[1fr,1.2fr] gap-16">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-4">
                  Let&apos;s start a conversation
                </h2>
                <p className="text-[hsl(var(--muted-foreground))] leading-relaxed">
                  Whether you need a CTO, cloud architecture, or a complete tech
                  strategy, I&apos;m here to help.
                </p>
              </div>

              <div className="space-y-4">
                {contactInfo.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-4 rounded-xl bg-[hsl(var(--card))] border border-[hsl(var(--border))] hover:border-[hsl(var(--primary))]/30 transition-all"
                  >
                    <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-[hsl(var(--primary))]/10 text-[hsl(var(--primary))]">
                      <item.icon size={20} />
                    </div>
                    <div>
                      <div className="text-sm text-[hsl(var(--muted-foreground))]">
                        {item.label}
                      </div>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith("http") ? "_blank" : undefined}
                          rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="font-medium text-[hsl(var(--foreground))] hover:text-[hsl(var(--primary))] transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span className="font-medium text-[hsl(var(--foreground))]">
                          {item.value}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <ContactForm />
          </div>
        </div>
      </section>

      <FAQSection />
    </>
  );
}
