import type { Metadata } from "next";
import { AnimatedSection } from "@/components/ui/animated-section";
import {
  HandHeart,
  Flame,
  ShieldCheck,
  Eye,
  FlaskConical,
  Recycle,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Our Standards",
  description:
    "The six non-negotiable principles behind every Kindred recipe. No artificial anything. No compromises. Ever.",
};

const standards = [
  {
    icon: HandHeart,
    title: "Ethically Sourced",
    description:
      "Every protein is free-range or wild-caught. Every farm is vetted. We maintain direct relationships with our growers and publish our sourcing origins annually. If we can\u2019t verify it, we don\u2019t use it.",
  },
  {
    icon: Flame,
    title: "Slow-Baked",
    description:
      "We bake at low temperatures for extended periods, preserving up to 95% of natural nutrients. This costs more and takes longer. We think it\u2019s worth it, and so do the dogs who eat our food.",
  },
  {
    icon: ShieldCheck,
    title: "No Artificial Anything",
    description:
      "No artificial colours, flavours, or preservatives. No BHA, BHT, or ethoxyquin. No fillers like corn, wheat, or soy. Our ingredient list reads like a recipe, not a chemistry experiment.",
  },
  {
    icon: Eye,
    title: "Transparently Made",
    description:
      "Every bag carries a batch number linked to a QR code. Scan it and see the source farm, production date, and full lab results. We believe you have the right to know exactly what\u2019s inside.",
  },
  {
    icon: FlaskConical,
    title: "Scientifically Formulated",
    description:
      "Our recipes are developed with veterinary nutritionists to meet AAFCO and FEDIAF standards. We balance macro and micronutrients for complete, everyday nutrition \u2014 not just marketing claims.",
  },
  {
    icon: Recycle,
    title: "Sustainably Packaged",
    description:
      "Our pouches use a compostable inner liner and recyclable outer shell. We\u2019re working toward fully home-compostable packaging by 2026. Better food shouldn\u2019t mean more waste.",
  },
];

export default function OurStandardsPage() {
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
                Standards
              </p>
              <h1
                className="text-display"
                style={{
                  color: "var(--color-ink)",
                  marginBottom: "2rem",
                  lineHeight: 1.05,
                }}
              >
                What we won&rsquo;t
                <br />
                compromise on
              </h1>
              <p
                className="text-body-lg"
                style={{
                  color: "var(--color-stone)",
                  maxWidth: "36rem",
                  marginInline: "auto",
                }}
              >
                Six principles that govern every recipe, every batch, every
                decision. These aren&rsquo;t aspirations. They&rsquo;re
                requirements.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── Standards Grid ── */}
      <section style={{ backgroundColor: "var(--color-cream-dark)" }}>
        <div className="container-wide section-spacing">
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto"
          >
            {standards.map((standard, index) => (
              <AnimatedSection key={standard.title} delay={index * 80}>
                <div
                  style={{
                    padding: "2.5rem",
                    backgroundColor: "var(--color-cream)",
                    borderRadius: "0.75rem",
                    border: "1px solid var(--color-border)",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    transition: "border-color 0.3s ease, box-shadow 0.3s ease",
                  }}
                >
                  {/* Icon */}
                  <div
                    style={{
                      width: "3rem",
                      height: "3rem",
                      borderRadius: "0.75rem",
                      backgroundColor: "var(--color-sand)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "1.75rem",
                    }}
                  >
                    <standard.icon
                      size={20}
                      style={{ color: "var(--color-terracotta)" }}
                      strokeWidth={1.5}
                    />
                  </div>

                  {/* Content */}
                  <h3
                    className="text-h4"
                    style={{
                      color: "var(--color-ink)",
                      marginBottom: "0.75rem",
                    }}
                  >
                    {standard.title}
                  </h3>
                  <p
                    style={{
                      color: "var(--color-stone)",
                      fontSize: "0.9375rem",
                      lineHeight: 1.75,
                      flex: 1,
                    }}
                  >
                    {standard.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Our Promise (Quote) ── */}
      <section className="section-dark">
        <div className="container-narrow section-spacing">
          <AnimatedSection>
            <div
              style={{
                textAlign: "center",
                maxWidth: "48rem",
                marginInline: "auto",
                paddingBlock: "3rem",
              }}
            >
              <p
                className="text-label"
                style={{
                  color: "var(--color-terracotta-light)",
                  marginBottom: "3rem",
                }}
              >
                Our Promise
              </p>
              <blockquote
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.5rem, 3.5vw, 2.5rem)",
                  fontWeight: 400,
                  color: "var(--color-cream)",
                  lineHeight: 1.35,
                  fontStyle: "italic",
                  margin: 0,
                  marginBottom: "2.5rem",
                }}
              >
                &ldquo;We will never put a product on the shelf that we
                wouldn&rsquo;t confidently feed to our own dogs. That is
                the line, and it will never move.&rdquo;
              </blockquote>
              <div>
                <p
                  style={{
                    color: "var(--color-cream)",
                    fontSize: "0.9375rem",
                    fontWeight: 500,
                    marginBottom: "0.25rem",
                  }}
                >
                  The Kindred Team
                </p>
                <p
                  style={{
                    color: "var(--color-warm-gray)",
                    fontSize: "0.8125rem",
                  }}
                >
                  Kuala Lumpur, Malaysia
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── Numbers Band ── */}
      <section
        style={{
          backgroundColor: "var(--color-cream)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div className="container-wide section-spacing">
          <AnimatedSection>
            <div
              className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center max-w-4xl mx-auto"
            >
              {[
                { number: "95%", label: "Nutrient retention" },
                { number: "0", label: "Artificial additives" },
                { number: "100%", label: "Batch-tested" },
                { number: "6", label: "Core standards" },
              ].map((stat, index) => (
                <AnimatedSection key={stat.label} delay={index * 100}>
                  <div>
                    <p
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(2rem, 4vw, 3rem)",
                        fontWeight: 400,
                        color: "var(--color-terracotta)",
                        lineHeight: 1,
                        marginBottom: "0.5rem",
                      }}
                    >
                      {stat.number}
                    </p>
                    <p
                      className="text-label"
                      style={{
                        color: "var(--color-stone)",
                        fontSize: "0.7rem",
                      }}
                    >
                      {stat.label}
                    </p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        style={{
          backgroundColor: "var(--color-sand)",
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
                See the standards in action
              </h2>
              <p
                style={{
                  color: "var(--color-stone)",
                  fontSize: "1.0625rem",
                  lineHeight: 1.7,
                  marginBottom: "2.5rem",
                }}
              >
                Explore how we turn these principles into real food, from
                sourcing to your dog&rsquo;s bowl.
              </p>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  gap: "1rem",
                }}
              >
                <a href="/how-its-made" className="btn-primary">
                  How It&rsquo;s Made
                  <ArrowRight
                    size={16}
                    style={{ marginLeft: "0.5rem" }}
                  />
                </a>
                <a href="/foods" className="btn-secondary">
                  Our Foods
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
