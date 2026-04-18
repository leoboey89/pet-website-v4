import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { JournalPost } from "@/data/journal";

interface JournalCardProps {
  post: JournalPost;
  featured?: boolean;
}

export function JournalCard({ post, featured = false }: JournalCardProps) {
  return (
    <Link
      href={`/journal/${post.slug}`}
      className={cn(
        "group block card-hover",
        featured ? "md:grid md:grid-cols-2 md:gap-8" : ""
      )}
    >
      <div
        className={cn(
          "image-reveal mb-4",
          featured ? "md:mb-0 aspect-[4/3]" : "aspect-[16/10]"
        )}
      >
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className={cn("flex flex-col justify-center", featured ? "py-4" : "")}>
        <div className="flex items-center gap-3 mb-3">
          <span className="text-[var(--text-caption)] tracking-[0.1em] uppercase text-[var(--color-terracotta)] font-medium">
            {post.category}
          </span>
          <span className="text-[var(--color-sand)]">&middot;</span>
          <span className="text-[var(--text-caption)] text-[var(--color-warm-gray)]">
            {post.readingTime}
          </span>
        </div>
        <h3
          className={cn(
            "group-hover:text-[var(--color-terracotta)] transition-colors duration-300",
            featured ? "text-h3 mb-4" : "text-h4 mb-3"
          )}
        >
          {post.title}
        </h3>
        <p
          className={cn(
            "text-[var(--color-stone)] line-clamp-2",
            featured ? "text-body-lg mb-6" : "text-sm mb-4"
          )}
        >
          {post.excerpt}
        </p>
        <div className="flex items-center gap-2 text-[var(--text-small)] text-[var(--color-earth)] group-hover:text-[var(--color-terracotta)] transition-colors">
          <span>Read article</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
        </div>
      </div>
    </Link>
  );
}
