import type { Metadata } from "next";
import { journalPosts } from "@/data/journal";
import { JournalCard } from "@/components/ui/journal-card";
import { AnimatedSection } from "@/components/ui/animated-section";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Stories, recipes, and insights from the Kindred team. Explore the science behind better pet nutrition.",
};

export default function JournalPage() {
  const featuredPost = journalPosts.find((post) => post.featured);
  const remainingPosts = journalPosts.filter((post) => post !== featuredPost);

  return (
    <main className="page-enter">
      {/* Hero */}
      <section
        style={{
          backgroundColor: "var(--color-cream)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div className="container-wide section-spacing">
          <AnimatedSection>
            <div
              style={{
                maxWidth: "48rem",
                marginInline: "auto",
                textAlign: "center",
              }}
            >
              <p
                className="text-label"
                style={{
                  color: "var(--color-terracotta)",
                  marginBottom: "1rem",
                }}
              >
                Explore
              </p>
              <h1
                className="text-display"
                style={{
                  color: "var(--color-ink)",
                  marginBottom: "1.5rem",
                }}
              >
                Journal
              </h1>
              <p
                style={{
                  fontSize: "1.125rem",
                  lineHeight: 1.7,
                  color: "var(--color-stone)",
                  maxWidth: "36rem",
                  marginInline: "auto",
                }}
              >
                Honest writing about nutrition science, sourcing stories, and
                the craft behind every recipe we make.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Featured Article */}
      {featuredPost && (
        <section
          style={{
            backgroundColor: "var(--color-cream-dark)",
            borderBottom: "1px solid var(--color-border)",
          }}
        >
          <div className="container-wide section-spacing">
            <AnimatedSection>
              <p
                className="text-label"
                style={{
                  color: "var(--color-earth)",
                  marginBottom: "2rem",
                }}
              >
                Featured
              </p>
              <JournalCard post={featuredPost} featured />
            </AnimatedSection>
          </div>
        </section>
      )}

      {/* Articles Grid */}
      <section style={{ backgroundColor: "var(--color-cream-dark)" }}>
        <div className="container-wide section-spacing">
          <AnimatedSection>
            <div className="divider" style={{ marginBottom: "3rem" }}>
              <p
                className="text-label"
                style={{ color: "var(--color-earth)" }}
              >
                All Articles
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

            {remainingPosts.map((post, index) => (
              <AnimatedSection key={post.slug} delay={index * 80}>
                <JournalCard post={post} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section
        style={{
          backgroundColor: "var(--color-sand)",
          borderTop: "1px solid var(--color-border)",
        }}
      >
        <div className="container-wide section-spacing">
          <AnimatedSection>
            <div
              style={{
                maxWidth: "40rem",
                marginInline: "auto",
                textAlign: "center",
              }}
            >
              <p
                className="text-label"
                style={{
                  color: "var(--color-earth)",
                  marginBottom: "1rem",
                }}
              >
                Stay curious
              </p>
              <h2
                className="text-h2"
                style={{
                  color: "var(--color-ink)",
                  marginBottom: "1.25rem",
                }}
              >
                Want more from Kindred?
              </h2>
              <p
                style={{
                  fontSize: "1.0625rem",
                  lineHeight: 1.7,
                  color: "var(--color-stone)",
                  marginBottom: "2rem",
                }}
              >
                New articles every week on nutrition, sourcing, and the science
                of slow-baked food. Follow along.
              </p>
              <a href="/foods" className="btn-primary">
                Explore Our Foods
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

    </main>
  );
}
