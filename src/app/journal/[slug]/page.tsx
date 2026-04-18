import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Calendar, User } from "lucide-react";
import { journalPosts } from "@/data/journal";
import { JournalCard } from "@/components/ui/journal-card";
import { AnimatedSection } from "@/components/ui/animated-section";

export async function generateStaticParams() {
  return journalPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = journalPosts.find((p) => p.slug === slug);

  if (!post) {
    return { title: "Article Not Found" };
  }

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = journalPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = journalPosts
    .filter((p) => p.category === post.category && p.slug !== post.slug)
    .slice(0, 3);

  const formattedDate = new Date(post.date).toLocaleDateString("en-MY", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <main className="page-enter">
      {/* Hero Image */}
      <section
        style={{
          position: "relative",
          height: "clamp(20rem, 50vh, 32rem)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "var(--color-ink)",
          }}
        >
          <img
            src={post.image}
            alt={post.title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: 0.6,
            }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(30, 28, 25, 0.7) 0%, transparent 60%)",
          }}
        />

        {/* Back Link */}
        <div
          className="container-wide"
          style={{
            position: "relative",
            zIndex: 10,
            paddingTop: "2rem",
          }}
        >
          <Link
            href="/journal"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              color: "var(--color-cream)",
              fontSize: "0.875rem",
              fontWeight: 500,
              letterSpacing: "0.05em",
              textDecoration: "none",
              opacity: 0.8,
              transition: "opacity 0.25s ease",
            }}
          >
            <ArrowLeft style={{ width: "1rem", height: "1rem" }} />
            Back to Journal
          </Link>
        </div>
      </section>

      {/* Article Header */}
      <section style={{ backgroundColor: "var(--color-cream)" }}>
        <div className="container-narrow section-spacing">
          <AnimatedSection>
            {/* Meta line */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "1.25rem",
                marginBottom: "2rem",
              }}
            >
              <span
                style={{
                  padding: "0.375rem 1rem",
                  borderRadius: "9999px",
                  backgroundColor: "var(--color-terracotta-light)",
                  color: "var(--color-terracotta)",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                {post.category}
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.375rem",
                  color: "var(--color-warm-gray)",
                  fontSize: "0.875rem",
                }}
              >
                <Clock style={{ width: "0.875rem", height: "0.875rem" }} />
                {post.readingTime}
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.375rem",
                  color: "var(--color-warm-gray)",
                  fontSize: "0.875rem",
                }}
              >
                <Calendar style={{ width: "0.875rem", height: "0.875rem" }} />
                {formattedDate}
              </span>
            </div>

            {/* Title */}
            <h1
              className="text-display"
              style={{
                color: "var(--color-ink)",
                marginBottom: "2rem",
                maxWidth: "44rem",
              }}
            >
              {post.title}
            </h1>

            {/* Author */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                paddingBottom: "3rem",
                borderBottom: "1px solid var(--color-border)",
              }}
            >
              <div
                style={{
                  width: "2.5rem",
                  height: "2.5rem",
                  borderRadius: "9999px",
                  backgroundColor: "var(--color-sand)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <User
                  style={{
                    width: "1.125rem",
                    height: "1.125rem",
                    color: "var(--color-earth)",
                  }}
                />
              </div>
              <div>
                <p
                  style={{
                    fontSize: "0.9375rem",
                    fontWeight: 600,
                    color: "var(--color-ink)",
                  }}
                >
                  {post.author}
                </p>
                <p
                  style={{
                    fontSize: "0.8125rem",
                    color: "var(--color-warm-gray)",
                  }}
                >
                  Kindred contributor
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Article Body */}
      <section style={{ backgroundColor: "var(--color-cream)" }}>
        <div className="container-narrow" style={{ paddingBottom: "5rem" }}>
          <AnimatedSection>
            <div
              style={{
                fontSize: "1.125rem",
                lineHeight: 1.85,
                color: "var(--color-stone)",
                maxWidth: "40rem",
              }}
            >
              {/* Lead paragraph */}
              <p
                className="text-body-lg"
                style={{
                  color: "var(--color-ink)",
                  marginBottom: "2rem",
                  fontSize: "1.25rem",
                  lineHeight: 1.75,
                }}
              >
                {post.excerpt}
              </p>

              {/* Body content */}
              {post.content.split("...").map((paragraph, index) => {
                const text = paragraph.trim();
                if (!text) return null;
                return (
                  <p key={index} style={{ marginBottom: "1.75rem" }}>
                    {text}.
                  </p>
                );
              })}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Related Articles */}
      {relatedPosts.length > 0 && (
        <section
          style={{
            backgroundColor: "var(--color-cream-dark)",
            borderTop: "1px solid var(--color-border)",
          }}
        >
          <div className="container-wide section-spacing">
            <AnimatedSection>
              <div
                style={{
                  textAlign: "center",
                  marginBottom: "3rem",
                }}
              >
                <p
                  className="text-label"
                  style={{
                    color: "var(--color-terracotta)",
                    marginBottom: "1rem",
                  }}
                >
                  Keep reading
                </p>
                <h2
                  className="text-h2"
                  style={{ color: "var(--color-ink)" }}
                >
                  More in {post.category}
                </h2>
              </div>
            </AnimatedSection>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

              {relatedPosts.map((relatedPost, index) => (
                <AnimatedSection key={relatedPost.slug} delay={index * 100}>
                  <JournalCard post={relatedPost} />
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      )}

    </main>
  );
}
