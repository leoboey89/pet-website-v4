import { journalPosts } from "@/data/journal";
import { JournalCard } from "@/components/ui/journal-card";
import { AnimatedSection } from "@/components/ui/animated-section";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function JournalPreview() {
  const latest = journalPosts.slice(0, 3);

  return (
    <section className="section-spacing bg-[var(--color-bg)]">
      <div className="container-wide">
        <AnimatedSection className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <p className="text-label text-[var(--color-terracotta)] mb-4">
              From the journal
            </p>
            <h2 className="text-h2">
              Stories, science & nutrition — told honestly.
            </h2>
          </div>
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 text-[var(--text-small)] text-[var(--color-earth)] hover:text-[var(--color-terracotta)] transition-colors group"
          >
            All articles
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {latest.map((post, i) => (
            <AnimatedSection key={post.slug} delay={i * 120}>
              <JournalCard post={post} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
