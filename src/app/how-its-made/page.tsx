import type { Metadata } from "next";
import { AnimatedSection } from "@/components/ui/animated-section";
import { Thermometer, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "How It's Made",
  description:
    "From ethically sourced ingredients to slow-baked perfection. An inside look at how Kindred pet food is crafted.",
};

const steps = [
  {
    number: "01",
    title: "Sourcing",
    description:
      "Every recipe begins at the source. We work directly with ethical farms in New Zealand and local growers across Southeast Asia. Our proteins are free-range and grass-fed. Our fruits and vegetables are selected at peak ripeness. No middlemen, no mystery supply chains \u2014 we know exactly where every ingredient comes from.",
    detail: "Free-range farms \u00b7 Direct partnerships \u00b7 Full traceability",
    image: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800&q=80",
    imageAlt: "Rolling green farmland in New Zealand",
  },
  {
    number: "02",
    title: "Preparation",
    description:
      "Whole ingredients arrive at our facility and are prepared by hand. Proteins are trimmed and portioned. Vegetables are washed and cut. Nothing is dehydrated, powdered, or processed beyond recognition. What goes into the bowl should look like what it started as.",
    detail: "Hand-prepared \u00b7 Whole ingredients \u00b7 Minimal processing",
    image: "https://images.unsplash.com/photo-1606567595334-d39972c85dbe?w=800&q=80",
    imageAlt: "Fresh whole ingredients being prepared",
  },
  {
    number: "03",
    title: "Slow-Baking",
    description:
      "This is where Kindred diverges from conventional pet food. Instead of high-temperature extrusion that destroys nutrients, we slow-bake every batch at low temperatures for extended periods. This preserves the natural vitamins, minerals, and amino acids while creating a texture dogs instinctively love.",
    detail: "Low temperature \u00b7 Extended bake \u00b7 Nutrient preservation",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
    imageAlt: "Slow-baking process in a commercial oven",
  },
  {
    number: "04",
    title: "Quality Testing",
    description:
      "Every batch is tested before it leaves our facility. We check for nutritional completeness, moisture content, pathogen safety, and palatability. Our quality team tastes every recipe (yes, really). If a batch doesn\u2019t pass, it doesn\u2019t ship. No exceptions.",
    detail: "Batch-tested \u00b7 Lab-verified \u00b7 Zero compromise",
    image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=800&q=80",
    imageAlt: "Quality control testing in laboratory",
  },
  {
    number: "05",
    title: "Packaging",
    description:
      "Our packaging is designed to protect freshness while respecting the environment. We use resealable, recyclable pouches with a compostable inner liner. Each bag features a clear ingredient list, batch number, and a QR code that traces back to the source farm.",
    detail: "Compostable liner \u00b7 Recyclable pouch \u00b7 QR traceability",
    image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&q=80",
    imageAlt: "Sustainable pet food packaging",
  },
];

const comparison = [
  {
    attribute: "Cooking Method",
    conventional: "High-heat extrusion (140\u2013180\u00b0C)",
    kindred: "Slow-baked at low temp (90\u2013120\u00b0C)",
  },
  {
    attribute: "Protein Source",
    conventional: "Rendered meal, by-products",
    kindred: "Whole, free-range muscle meat",
  },
  {
    attribute: "Preservatives",
    conventional: "BHA, BHT, ethoxyquin",
    kindred: "Natural tocopherols only",
  },
  {
    attribute: "Ingredient Traceability",
    conventional: "Aggregated, unspecified",
    kindred: "Single-source, QR traceable",
  },
  {
    attribute: "Nutrient Retention",
    conventional: "~40\u201360% after processing",
    kindred: "~85\u201395% after slow-baking",
  },
  {
    attribute: "Fillers",
    conventional: "Corn, wheat, soy",
    kindred: "None. Ever.",
  },
];

export default function HowItsMadePage() {
  return (
    <div className="page-enter">
      {/* ── Hero ── */}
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
                maxWidth: "52rem",
                marginInline: "auto",
                textAlign: "center",
              }}
            >
              <p
                className="text-label"
                style={{
                  color: "var(--color-terracotta)",
                  marginBottom: "1.5rem",
                }}
              >
                Process
              </p>
              <h1
                className="text-display"
                style={{
                  color: "var(--color-ink)",
                  marginBottom: "2rem",
                  lineHeight: 1.05,
                }}
              >
                How It&rsquo;s Made
              </h1>
              <p
                className="text-body-lg"
                style={{
                  color: "var(--color-stone)",
                  maxWidth: "38rem",
                  marginInline: "auto",
                }}
              >
                Most pet food is manufactured. Ours is crafted. Here&rsquo;s
                what happens between farm and bowl.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── Steps ── */}
      <section style={{ backgroundColor: "var(--color-cream-dark)" }}>
        <div className="container-wide section-spacing">
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "0",
            }}
          >
            {steps.map((step, index) => (
              <AnimatedSection key={step.number} delay={index * 60}>
                <div
                  className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 py-16 items-center"
                  style={{
                    borderBottom:
                      index < steps.length - 1
                        ? "1px solid var(--color-border)"
                        : "none",
                  }}
                >
                  {/* Text content */}
                  <div
                    style={{
                      order: index % 2 === 0 ? 1 : 2,
                    }}
                    className="process-text"
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(3rem, 6vw, 5rem)",
                        fontWeight: 300,
                        color: "var(--color-border)",
                        lineHeight: 1,
                        display: "block",
                        marginBottom: "1rem",
                      }}
                    >
                      {step.number}
                    </span>
                    <h2
                      className="text-h2"
                      style={{
                        color: "var(--color-ink)",
                        marginBottom: "1.25rem",
                      }}
                    >
                      {step.title}
                    </h2>
                    <p
                      style={{
                        color: "var(--color-stone)",
                        fontSize: "1rem",
                        lineHeight: 1.8,
                        marginBottom: "1.5rem",
                        maxWidth: "32rem",
                      }}
                    >
                      {step.description}
                    </p>
                    <p
                      className="text-label"
                      style={{
                        color: "var(--color-earth)",
                        fontSize: "0.7rem",
                      }}
                    >
                      {step.detail}
                    </p>
                  </div>

                  {/* Image */}
                  <div
                    style={{
                      order: index % 2 === 0 ? 2 : 1,
                    }}
                  >
                    <div
                      className="image-reveal"
                      style={{
                        aspectRatio: "4 / 3",
                        borderRadius: "0.75rem",
                        overflow: "hidden",
                      }}
                    >
                      <img
                        src={step.image}
                        alt={step.imageAlt}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Temperature Matters ── */}
      <section style={{ backgroundColor: "var(--color-cream)" }}>
        <div className="container-narrow section-spacing">
          <AnimatedSection>
            <div
              style={{
                textAlign: "center",
                maxWidth: "40rem",
                marginInline: "auto",
              }}
            >
              <Thermometer
                size={36}
                style={{
                  color: "var(--color-terracotta)",
                  marginBottom: "2rem",
                  marginInline: "auto",
                  display: "block",
                }}
                strokeWidth={1.5}
              />
              <h2
                className="text-h2"
                style={{
                  color: "var(--color-ink)",
                  marginBottom: "1.5rem",
                  fontFamily: "var(--font-display)",
                }}
              >
                Temperature matters
              </h2>
              <p
                style={{
                  color: "var(--color-stone)",
                  fontSize: "1.0625rem",
                  lineHeight: 1.8,
                  marginBottom: "1.5rem",
                }}
              >
                Conventional kibble is extruded at temperatures exceeding
                150&deg;C. At that heat, proteins denature, vitamins
                degrade, and natural flavours are destroyed \u2014 which is
                why artificial palatants are added afterwards.
              </p>
              <p
                style={{
                  color: "var(--color-stone)",
                  fontSize: "1.0625rem",
                  lineHeight: 1.8,
                }}
              >
                Kindred slow-bakes between 90&ndash;120&deg;C for extended
                periods. The result is food that retains up to 95% of its
                original nutritional value. Dogs can taste the difference.
                So can their bodies.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <div className="divider" />

      {/* ── Comparison ── */}
      <section className="section-dark">
        <div className="container-wide section-spacing">
          <AnimatedSection>
            <div
              style={{
                textAlign: "center",
                marginBottom: "4rem",
              }}
            >
              <p
                className="text-label"
                style={{
                  color: "var(--color-terracotta-light)",
                  marginBottom: "1rem",
                }}
              >
                The Difference
              </p>
              <h2
                className="text-h2"
                style={{ color: "var(--color-cream)" }}
              >
                Conventional vs. Kindred
              </h2>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={100}>
            <div
              style={{
                maxWidth: "52rem",
                marginInline: "auto",
                overflow: "hidden",
                borderRadius: "0.75rem",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              {/* Table header */}
              <div
                className="hidden sm:grid"
                style={{
                  gridTemplateColumns: "1fr 1fr 1fr",
                  backgroundColor: "rgba(255,255,255,0.04)",
                  borderBottom: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <div
                  className="text-label"
                  style={{
                    padding: "1.25rem 1.5rem",
                    color: "var(--color-warm-gray)",
                    fontSize: "0.7rem",
                  }}
                />
                <div
                  className="text-label"
                  style={{
                    padding: "1.25rem 1.5rem",
                    color: "var(--color-warm-gray)",
                    fontSize: "0.7rem",
                  }}
                >
                  Conventional
                </div>
                <div
                  className="text-label"
                  style={{
                    padding: "1.25rem 1.5rem",
                    color: "var(--color-terracotta-light)",
                    fontSize: "0.7rem",
                  }}
                >
                  Kindred
                </div>
              </div>

              {/* Table rows — desktop: 3 col grid, mobile: stacked cards */}
              {comparison.map((row, index) => (
                <div
                  key={row.attribute}
                  style={{
                    borderBottom:
                      index < comparison.length - 1
                        ? "1px solid rgba(255,255,255,0.06)"
                        : "none",
                  }}
                >
                  {/* Desktop row */}
                  <div
                    className="hidden sm:grid"
                    style={{ gridTemplateColumns: "1fr 1fr 1fr" }}
                  >
                    <div style={{ padding: "1rem 1.5rem", color: "var(--color-cream)", fontSize: "0.875rem", fontWeight: 500 }}>
                      {row.attribute}
                    </div>
                    <div style={{ padding: "1rem 1.5rem", color: "var(--color-warm-gray)", fontSize: "0.875rem", opacity: 0.7 }}>
                      {row.conventional}
                    </div>
                    <div style={{ padding: "1rem 1.5rem", color: "var(--color-sage)", fontSize: "0.875rem", fontWeight: 500 }}>
                      {row.kindred}
                    </div>
                  </div>
                  {/* Mobile card */}
                  <div className="sm:hidden" style={{ padding: "1.25rem 1.5rem" }}>
                    <div style={{ color: "var(--color-cream)", fontSize: "0.8125rem", fontWeight: 600, marginBottom: "0.5rem" }}>
                      {row.attribute}
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}>
                      <div>
                        <div style={{ color: "var(--color-warm-gray)", fontSize: "0.6875rem", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.25rem", opacity: 0.6 }}>Conventional</div>
                        <div style={{ color: "var(--color-warm-gray)", fontSize: "0.8125rem", opacity: 0.7 }}>{row.conventional}</div>
                      </div>
                      <div>
                        <div style={{ color: "var(--color-terracotta-light)", fontSize: "0.6875rem", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.25rem" }}>Kindred</div>
                        <div style={{ color: "var(--color-sage)", fontSize: "0.8125rem", fontWeight: 500 }}>{row.kindred}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        style={{
          backgroundColor: "var(--color-sand)",
          borderTop: "1px solid var(--color-border)",
        }}
      >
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
                Taste the difference yourself
              </h2>
              <p
                style={{
                  color: "var(--color-stone)",
                  fontSize: "1.0625rem",
                  lineHeight: 1.7,
                  marginBottom: "2.5rem",
                }}
              >
                Browse our full range of slow-baked recipes and
                supplements.
              </p>
              <a href="/foods" className="btn-primary">
                See Our Recipes
                <ArrowRight size={16} style={{ marginLeft: "0.5rem" }} />
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

    </div>
  );
}
