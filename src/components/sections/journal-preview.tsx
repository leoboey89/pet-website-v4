import { journalPosts } from "@/data/journal";
import { JournalCard } from "@/components/ui/journal-card";
import { AnimatedSection } from "@/components/ui/animated-section";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function JournalPreview() {
  const featured = journalPosts.find((p) => p.featured) || journalPosts[0];
  const others = journalPosts
    .filter((p) => p.slug !== featured.slug)
    .slice(0, 2);

  return (
    <section className="section-spacing bg-[var(--color-bg)]">
      <div className="container-wide">
        <AnimatedSection className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-14">
          <div>
            <p className="text-label text-[var(--color-terracotta)] mb-4">
              From the journal
            </p>
            <h2 className="text-h2">
              Stories, science &amp; nutrition
              <br className="hidden lg:block" />
              <span className="italic"> — told honestly.</span>
            </h2>
          </div>
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 text-[var(--text-small)] font-medium text-[var(--color-earth)] hover:text-[var(--color-terracotta)] transition-colors group"
          >
            All articles
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </AnimatedSection>

        {/* Featured + Side Stack Layout */}
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Large Featured Card */}
          <AnimatedSection>
            <Link
              href={`/journal/${featured.slug}`}
              className="group block h-full"
            >
              <div className="image-reveal aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[420px] relative">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="w-full h-full object-cover"
                />
                {/* Overlay with content */}
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)]/90 via-[var(--color-ink)]/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-[11px] tracking-[0.1em] uppercase text-[var(--color-terracotta-light)] font-semibold">
                      {featured.category}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-[var(--color-warm-gray)]" />
                    <span className="text-[11px] text-[var(--color-warm-gray)]">
                      {featured.readingTime}
                    </span>
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl lg:text-2xl text-white leading-snug group-hover:text-[var(--color-terracotta-light)] transition-colors mb-3">
                    {featured.title}
                  </h3>
                  <p className="text-[13px] text-[var(--color-warm-gray)] line-clamp-2 max-w-md">
                    {featured.excerpt}
                  </p>
                </div>
              </div>
            </Link>
          </AnimatedSection>

          {/* Side Stack */}
          <div className="flex flex-col gap-6">
            {others.map((post, i) => (
              <AnimatedSection key={post.slug} delay={i * 120}>
                <Link
                  href={`/journal/${post.slug}`}
                  className="group grid grid-cols-[140px_1fr] sm:grid-cols-[180px_1fr] gap-5 items-center"
                >
                  <div className="image-reveal aspect-square">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[10px] tracking-[0.1em] uppercase text-[var(--color-terracotta)] font-semibold">
                        {post.category}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-[var(--color-sand)]" />
                      <span className="text-[10px] text-[var(--color-warm-gray)]">
                        {post.readingTime}
                      </span>
                    </div>
                    <h3 className="font-[family-name:var(--font-display)] text-base lg:text-lg leading-snug text-[var(--color-ink)] group-hover:text-[var(--color-terracotta)] transition-colors mb-2">
                      {post.title}
                    </h3>
                    <p className="text-[12px] text-[var(--color-stone)] line-clamp-2 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
