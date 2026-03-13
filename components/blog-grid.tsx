"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ExternalLink, Calendar, Clock, Loader2 } from "lucide-react";

interface BlogPost {
  title: string;
  link: string;
  thumbnail: string;
  pubDate: string;
  description: string;
  categories: string[];
}

export function BlogGrid() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await fetch(
          "https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@moeidsaleem"
        );
        const data = await response.json();
        if (data.status === "ok") {
          setPosts(data.items.slice(0, 12));
        } else {
          setError(true);
        }
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    fetchPosts();
  }, []);

  if (loading) {
    return (
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6 flex flex-col items-center justify-center min-h-[300px]">
          <Loader2 className="w-8 h-8 animate-spin text-[hsl(var(--primary))]" />
          <p className="mt-4 text-[hsl(var(--muted-foreground))]">
            Loading articles from Medium...
          </p>
        </div>
      </section>
    );
  }

  if (error || posts.length === 0) {
    return (
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-[hsl(var(--muted-foreground))]">
            Unable to load articles. Please visit{" "}
            <a
              href="https://medium.com/@moeidsaleem"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[hsl(var(--primary))] hover:underline"
            >
              Medium
            </a>{" "}
            directly.
          </p>
        </div>
      </section>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getReadingTime = (text: string) => {
    const wordsPerMinute = 200;
    const words = text.replace(/<[^>]*>/g, "").split(/\s+/).length;
    const minutes = Math.ceil(words / wordsPerMinute);
    return `${minutes} min read`;
  };

  const stripHtml = (html: string) => {
    return html.replace(/<[^>]*>/g, "").substring(0, 150) + "...";
  };

  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, index) => (
            <a
              key={index}
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl overflow-hidden bg-[hsl(var(--card))] border border-[hsl(var(--border))] hover:border-[hsl(var(--primary))]/30 transition-all"
            >
              {/* Thumbnail */}
              <div className="relative aspect-[16/9] overflow-hidden">
                {post.thumbnail ? (
                  <Image
                    src={post.thumbnail}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                ) : (
                  <div className="absolute inset-0 bg-[hsl(var(--muted))] flex items-center justify-center">
                    <span className="text-4xl font-bold text-[hsl(var(--muted-foreground))]">
                      {post.title.charAt(0)}
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--card))] via-transparent to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-[hsl(var(--muted-foreground))] mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar size={12} />
                    {formatDate(post.pubDate)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    {getReadingTime(post.description)}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-[hsl(var(--foreground))] group-hover:text-[hsl(var(--primary))] transition-colors mb-2 line-clamp-2 flex items-start gap-2">
                  {post.title}
                  <ExternalLink
                    size={14}
                    className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0 mt-1"
                  />
                </h3>
                <p className="text-sm text-[hsl(var(--muted-foreground))] line-clamp-2">
                  {stripHtml(post.description)}
                </p>
                {post.categories.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {post.categories.slice(0, 2).map((category) => (
                      <span
                        key={category}
                        className="px-2 py-0.5 text-xs font-medium text-[hsl(var(--muted-foreground))] bg-[hsl(var(--muted))] rounded"
                      >
                        {category}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
