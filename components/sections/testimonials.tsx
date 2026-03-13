"use client";

import { useState } from "react";
import Image from "next/image";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    quote:
      "Moeid is one of the most talented engineers I've worked with. His ability to architect complex systems while keeping the big picture in mind is remarkable.",
    author: "Harvey Morrison",
    role: "CEO, BigMarker",
    image: "/assets/images/testimonials/harvey.jpeg",
  },
  {
    quote:
      "Working with Moeid transformed our startup. His technical leadership and strategic thinking helped us scale from 0 to 100K users in just 8 months.",
    author: "Daniyal Ahmed",
    role: "Founder, AllStars Digital",
    image: "/assets/images/testimonials/daniyal.jpeg",
  },
  {
    quote:
      "Moeid's expertise in cloud architecture saved us countless hours and significantly reduced our infrastructure costs. Highly recommend his consulting services.",
    author: "Kamran Ali",
    role: "CTO, Dubizzo",
    image: "/assets/images/testimonials/kamran.jpeg",
  },
];

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-mono text-[hsl(var(--primary))] uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-[hsl(var(--foreground))]">
            What People Say
          </h2>
        </div>

        {/* Testimonial Card */}
        <div className="max-w-3xl mx-auto">
          <div className="relative p-8 sm:p-12 rounded-3xl bg-[hsl(var(--card))] border border-[hsl(var(--border))]">
            {/* Quote Icon */}
            <Quote
              size={48}
              className="absolute top-8 left-8 text-[hsl(var(--primary))]/20"
            />

            {/* Content */}
            <div className="relative z-10 text-center">
              <blockquote className="text-xl sm:text-2xl text-[hsl(var(--foreground))] leading-relaxed mb-8">
                &ldquo;{testimonials[activeIndex].quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center justify-center gap-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-[hsl(var(--primary))]/20">
                  <Image
                    src={testimonials[activeIndex].image}
                    alt={testimonials[activeIndex].author}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-[hsl(var(--foreground))]">
                    {testimonials[activeIndex].author}
                  </div>
                  <div className="text-sm text-[hsl(var(--muted-foreground))]">
                    {testimonials[activeIndex].role}
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prevTestimonial}
                className="p-2 rounded-full text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] hover:bg-[hsl(var(--muted))] transition-all"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Dots */}
              <div className="flex items-center gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === activeIndex
                        ? "w-6 bg-[hsl(var(--primary))]"
                        : "bg-[hsl(var(--muted))]"
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="p-2 rounded-full text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] hover:bg-[hsl(var(--muted))] transition-all"
                aria-label="Next testimonial"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
