import type { Metadata } from "next";
import { AnimatedSection } from "@/components/ui/animated-section";
import { Heart, Leaf, Shield, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "How Kindred started with one question: what if we fed our dogs the way we wish we could eat?",
};

const milestones = [
  {
    year: "2020",
    title: "Founded",
    description:
      "Kindred began in a small kitchen in Kuala Lumpur, driven by the belief that dogs deserve food made with the same care we put into our own meals.",
  },
  {
    year: "2021",
    title: "First Product",
    description:
      "Our inaugural Slow-Baked Duck recipe launched online, selling out within 72 hours. The response told us everything we needed to know.",
  },
  {
    year: "2022",
    title: "Expanded to Stores",
    description:
      "Kindred arrived on shelves across Malaysia, partnering with independent pet stores who shared our philosophy of transparency and quality.",
  },
  {
    year: "2023",
    title: "New Zealand Partnership",
    description:
      "We partnered with ethical farms in New Zealand to source the finest free-range proteins, setting a new standard for pet food in Southeast Asia.",
  },
  {
    year: "2024",
    title: "Supplements Launch",
    description:
      "Our Daily Supplement range launched, extending our whole-food philosophy into gut health, joint support, and skin & coat care.",
  },
  {
    year: "2025",
    title: "10,000+ Happy Dogs",
    description:
      "A milestone that humbles us. Ten thousand dogs thriving on Kindred means ten thousand families who trusted us with what matters most.",
  },
];

const values = [
  {
    icon: Heart,
    title: "Radical Honesty",
    description:
      "Every ingredient is listed. Every source is named. We believe transparency isn\u2019t a feature \u2014 it\u2019s a responsibility. If we wouldn\u2019t eat it, we won\u2019t feed it.",
  },
  {
    icon: Leaf,
    title: "Gentle on the Earth",
    description:
      "From sustainably sourced proteins to compostable packaging, every decision is weighed against its environmental cost. Better food shouldn\u2019t come at the planet\u2019s expense.",
  },
  {
    icon: Shield,
    title: "Uncompromising Quality",
    description:
      "We slow-bake at low temperatures to preserve nutrients. We test every batch. We reject anything that doesn\u2019t meet our standards \u2014 even when it costs us.",
  },
];

export default function OurStoryPage() {
  return (
    <div className="page-enter">
      {/* ── Hero ── */}
      <section
        style={{
          position: "relative",
          minHeight: "85vh",
          display: "flex",
          alignItems: "flex-end",
          backgroundColor: "var(--color-ink)",
          overflow: "hidden",
        }}
      >
        {/* Background image */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            overflow: "hidden",
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=1920&q=80"
            alt="Two dogs running happily in a field"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: 0.45,
            }}
          />
        </div>
        {/* Gradient overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, var(--color-ink) 0%, transparent 60%)",
          }}
        />
        <div
          className="container-wide"
          style={{
            position: "relative",
            zIndex: 1,
            paddingBottom: "5rem",
            paddingTop: "10rem",
          }}
        >
          <AnimatedSection>
            <p
              className="text-label"
              style={{
                color: "var(--color-terracotta-light)",
                marginBottom: "1.5rem",
              }}
            >
              Our Story
            </p>
            <h1
              className="text-display"
              style={{
                color: "var(--color-cream)",
                maxWidth: "52rem",
                marginBottom: "2rem",
                lineHeight: 1.05,
              }}
            >
              Born from a simple
              <br />
              belief: they deserve
              <br />
              better.
            </h1>
            <p
              className="text-body-lg"
              style={{
                color: "var(--color-sand)",
                maxWidth: "36rem",
                opacity: 0.85,
              }}
            >
              Every great brand starts with a question. Ours was: why does
              the food we feed our most loyal companions look nothing like
              real food?
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ── Founder Story ── */}
      <section style={{ backgroundColor: "var(--color-cream)" }}>
        <div className="container-narrow section-spacing">
          <AnimatedSection>
            <div
              style={{
                maxWidth: "44rem",
                marginInline: "auto",
              }}
            >
              <p
                className="text-label"
                style={{
                  color: "var(--color-terracotta)",
                  marginBottom: "2rem",
                }}
              >
                The Beginning
              </p>
              <h2
                className="text-h1"
                style={{
                  color: "var(--color-ink)",
                  marginBottom: "2.5rem",
                  lineHeight: 1.15,
                  fontFamily: "var(--font-display)",
                }}
              >
                It started with a dog named Kopi, a bag of kibble, and a
                growing sense that something wasn&rsquo;t right.
              </h2>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.5rem",
                  color: "var(--color-stone)",
                  fontSize: "1.0625rem",
                  lineHeight: 1.8,
                }}
              >
                <p>
                  When our founder read the ingredient label on a premium
                  bag of dog food, they found a list of things they
                  couldn&rsquo;t pronounce, fillers that served no
                  nutritional purpose, and marketing language designed to
                  obscure rather than inform.
                </p>
                <p>
                  That moment sparked a two-year journey through pet
                  nutrition science, ethical sourcing networks, and
                  conversations with veterinarians across Southeast Asia.
                  The conclusion was clear: dogs don&rsquo;t need more
                  options. They need better ones.
                </p>
                <p>
                  Kindred was built on a promise to make food that is
                  honest in its ingredients, gentle in its process, and
                  worthy of the animals who eat it. Every recipe we create
                  still begins with that same question: would I feed this
                  to Kopi?
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <div className="divider" />

      {/* ── Timeline ── */}
      <section style={{ backgroundColor: "var(--color-cream)" }}>
        <div className="container-narrow section-spacing">
          <AnimatedSection>
            <div style={{ textAlign: "center", marginBottom: "4rem" }}>
              <p
                className="text-label"
                style={{
                  color: "var(--color-terracotta)",
                  marginBottom: "1rem",
                }}
              >
                Milestones
              </p>
              <h2
                className="text-h2"
                style={{ color: "var(--color-ink)" }}
              >
                The journey so far
              </h2>
            </div>
          </AnimatedSection>

          <div
            style={{
              maxWidth: "40rem",
              marginInline: "auto",
              position: "relative",
            }}
          >
            {/* Vertical line */}
            <div
              style={{
                position: "absolute",
                left: "1.75rem",
                top: "0.5rem",
                bottom: "0.5rem",
                width: "1px",
                backgroundColor: "var(--color-border)",
              }}
            />

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "3rem",
              }}
            >
              {milestones.map((milestone, index) => (
                <AnimatedSection key={milestone.year} delay={index * 80}>
                  <div
                    style={{
                      display: "flex",
                      gap: "2rem",
                      alignItems: "flex-start",
                    }}
                  >
                    {/* Year marker */}
                    <div
                      style={{
                        flexShrink: 0,
                        width: "3.5rem",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: "0.5rem",
                      }}
                    >
                      <div
                        style={{
                          width: "0.75rem",
                          height: "0.75rem",
                          borderRadius: "50%",
                          backgroundColor: "var(--color-terracotta)",
                          border: "3px solid var(--color-cream)",
                          boxShadow: "0 0 0 1px var(--color-terracotta)",
                        }}
                      />
                      <span
                        className="text-label"
                        style={{
                          color: "var(--color-terracotta)",
                          fontSize: "0.75rem",
                        }}
                      >
                        {milestone.year}
                      </span>
                    </div>

                    {/* Content */}
                    <div style={{ paddingBottom: "0.5rem" }}>
                      <h3
                        className="text-h4"
                        style={{
                          color: "var(--color-ink)",
                          marginBottom: "0.5rem",
                        }}
                      >
                        {milestone.title}
                      </h3>
                      <p
                        style={{
                          color: "var(--color-stone)",
                          fontSize: "0.9375rem",
                          lineHeight: 1.7,
                        }}
                      >
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="section-dark">
        <div className="container-wide section-spacing">
          <AnimatedSection>
            <div
              style={{
                textAlign: "center",
                marginBottom: "4.5rem",
              }}
            >
              <p
                className="text-label"
                style={{
                  color: "var(--color-terracotta-light)",
                  marginBottom: "1rem",
                }}
              >
                What We Stand For
              </p>
              <h2
                className="text-h2"
                style={{ color: "var(--color-cream)" }}
              >
                Three principles that guide
                <br />
                everything we do
              </h2>
            </div>
          </AnimatedSection>

          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 max-w-5xl mx-auto"
          >
            {values.map((value, index) => (
              <AnimatedSection key={value.title} delay={index * 120}>
                <div
                  style={{
                    padding: "2.5rem",
                    borderRadius: "1rem",
                    border: "1px solid rgba(255,255,255,0.08)",
                    backgroundColor: "rgba(255,255,255,0.03)",
                  }}
                >
                  <value.icon
                    size={28}
                    style={{
                      color: "var(--color-terracotta-light)",
                      marginBottom: "1.5rem",
                    }}
                    strokeWidth={1.5}
                  />
                  <h3
                    className="text-h3"
                    style={{
                      color: "var(--color-cream)",
                      marginBottom: "1rem",
                    }}
                  >
                    {value.title}
                  </h3>
                  <p
                    style={{
                      color: "var(--color-sand)",
                      fontSize: "0.9375rem",
                      lineHeight: 1.75,
                      opacity: 0.8,
                    }}
                  >
                    {value.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ backgroundColor: "var(--color-cream)" }}>
        <div className="container-narrow section-spacing">
          <AnimatedSection>
            <div
              style={{
                textAlign: "center",
                maxWidth: "36rem",
                marginInline: "auto",
              }}
            >
              <h2
                className="text-h2"
                style={{
                  color: "var(--color-ink)",
                  marginBottom: "1.25rem",
                  fontFamily: "var(--font-display)",
                }}
              >
                Ready to see what honest
                <br />
                pet food looks like?
              </h2>
              <p
                style={{
                  color: "var(--color-stone)",
                  fontSize: "1.0625rem",
                  lineHeight: 1.7,
                  marginBottom: "2.5rem",
                }}
              >
                Explore our range of slow-baked recipes, each made with
                real ingredients you can see, smell, and recognise.
              </p>
              <a href="/foods" className="btn-primary">
                Explore Our Foods
                <ArrowRight size={16} style={{ marginLeft: "0.5rem" }} />
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
