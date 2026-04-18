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
        featured ? "md:grid md:grid-cols-2 md:gap-10 lg:gap-14 items-center" : ""
      )}
    >
      <div
        className={cn(
          "image-reveal mb-5",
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
          <span className="text-[11px] tracking-[0.1em] uppercase text-[var(--color-terracotta)] font-semibold">
            {post.category}
          </span>
          <span className="w-1 h-1 rounded-full bg-[var(--color-sand)]" />
          <span className="text-[11px] text-[var(--color-warm-gray)]">
            {post.readingTime}
          </span>
        </div>
        <h3
          className={cn(
            "font-[family-name:var(--font-display)] group-hover:text-[var(--color-terracotta)] transition-colors duration-300 leading-snug",
            featured ? "text-2xl lg:text-3xl mb-4" : "text-lg mb-3"
          )}
        >
          {post.title}
        </h3>
        <p
          className={cn(
            "text-[var(--color-stone)] line-clamp-2 leading-relaxed",
            featured ? "text-base mb-6" : "text-[13px] mb-4"
          )}
        >
          {post.excerpt}
        </p>
        <div className="flex items-center gap-2 text-[13px] font-medium text-[var(--color-earth)] group-hover:text-[var(--color-terracotta)] transition-colors">
          <span>Read article</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
        </div>
      </div>
    </Link>
  );
}
