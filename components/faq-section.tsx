"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "What services does Moeid Saleem Khan offer?",
    answer:
      "I offer cloud infrastructure setup (AWS, Azure, GCP, Kubernetes), web and mobile app development, system architecture design, backend engineering with microservices, fractional CTO services, and a 90-day startup scale-up program.",
  },
  {
    question: "Where is Moeid based and what regions do you serve?",
    answer:
      "I'm based in Dubai, UAE (DIFC) and work with clients globally. I've delivered projects across the UAE, MENA region, Europe, and North America. Remote collaboration is my forte.",
  },
  {
    question: "How can I hire you as a Fractional CTO?",
    answer:
      "You can book a free consultation call via Calendly or use the contact form above. Fractional CTO engagements typically start with a discovery session, followed by a tailored 90-day plan.",
  },
  {
    question: "What is the 90-Day Scale-Up Plan?",
    answer:
      "The 90-Day Scale-Up Plan is a structured program: Days 1-30 cover Strategy & Discovery (roadmaps, stack selection, architecture). Days 31-60 focus on Build & Implement (infrastructure, sprints, CI/CD). Days 61-90 handle Launch & Optimize (deployment, monitoring, handover).",
  },
  {
    question: "What is your typical engagement model?",
    answer:
      "I work on both project-based and retainer engagements. For startups, the 90-day plan is ideal. For enterprises, I offer ongoing advisory and architecture consulting. Every engagement begins with a free consultation to understand your needs.",
  },
  {
    question: "Can you help audit our existing technology stack?",
    answer:
      "Absolutely. I offer comprehensive tech audits covering architecture review, code quality assessment, infrastructure analysis, security evaluation, and actionable recommendations for improvement and scaling.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-[hsl(var(--card))]">
      <div className="max-w-3xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-sm font-mono text-[hsl(var(--primary))] uppercase tracking-wider">
            FAQ
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-[hsl(var(--foreground))]">
            Frequently Asked Questions
          </h2>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-xl border border-[hsl(var(--border))] overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between gap-4 p-6 text-left bg-[hsl(var(--background))] hover:bg-[hsl(var(--muted))]/50 transition-colors"
              >
                <span className="font-medium text-[hsl(var(--foreground))]">
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <Minus
                    size={20}
                    className="text-[hsl(var(--primary))] shrink-0"
                  />
                ) : (
                  <Plus
                    size={20}
                    className="text-[hsl(var(--muted-foreground))] shrink-0"
                  />
                )}
              </button>
              <div
                className={cn(
                  "grid transition-all duration-200",
                  openIndex === index
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                )}
              >
                <div className="overflow-hidden">
                  <p className="p-6 pt-0 text-[hsl(var(--muted-foreground))] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
