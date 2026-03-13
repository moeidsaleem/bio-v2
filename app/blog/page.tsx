import { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { BlogGrid } from "@/components/blog-grid";
import { Twitter } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog & Articles | Moeid Saleem Khan - Tech Insights",
  description:
    "Read Moeid Saleem Khan's latest articles on cloud architecture, Kubernetes, enterprise software development, startup technology, and engineering leadership.",
};

export default function BlogPage() {
  return (
    <>
      <PageHeader
        tag="Blog"
        title="Articles &"
        titleHighlight="Insights"
        description="Thoughts on technology, cloud architecture, startup ecosystems, and building products that matter."
      />
      <BlogGrid />

      {/* Newsletter CTA */}
      <section className="py-24 bg-[hsl(var(--card))]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <span className="text-sm font-mono text-[hsl(var(--primary))] uppercase tracking-wider">
            Stay Updated
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-[hsl(var(--foreground))]">
            Get Tech Insights Delivered
          </h2>
          <p className="mt-4 text-lg text-[hsl(var(--muted-foreground))] max-w-xl mx-auto">
            Follow me on Medium for the latest articles on cloud architecture,
            startup tech, and engineering leadership.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="https://medium.com/@moeidsaleem"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[hsl(var(--primary-foreground))] bg-[hsl(var(--primary))] rounded-full hover:opacity-90 transition-all"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5"
                fill="currentColor"
              >
                <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
              </svg>
              Follow on Medium
            </a>
            <a
              href="https://twitter.com/moeidsaleem"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[hsl(var(--foreground))] border border-[hsl(var(--border))] rounded-full hover:bg-[hsl(var(--muted))] transition-all"
            >
              <Twitter size={18} />
              Follow on Twitter
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
