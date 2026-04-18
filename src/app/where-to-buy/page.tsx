"use client";

import { useState } from "react";
import { stockists, states } from "@/data/stockists";
import { AnimatedSection } from "@/components/ui/animated-section";
import {
  ArrowUpRight,
  MapPin,
  Clock,
  Phone,
  Store,
  Stethoscope,
  ShoppingCart,
} from "lucide-react";

const typeIcons: Record<string, typeof Store> = {
  "Pet Store": Store,
  "Veterinary Clinic": Stethoscope,
  Grocery: ShoppingCart,
};

const typeColors: Record<string, string> = {
  "Pet Store": "var(--color-sage)",
  "Veterinary Clinic": "var(--color-terracotta)",
  Grocery: "var(--color-earth)",
};

export default function WhereToBuyPage() {
  const [activeState, setActiveState] = useState("All States");

  const filteredStockists =
    activeState === "All States"
      ? stockists
      : stockists.filter((s) => s.state === activeState);

  return (
    <div className="page-enter">
      {/* ── Hero — Online Shop CTA ── */}
      <section className="section-dark">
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
                  color: "var(--color-terracotta-light)",
                  marginBottom: "1.5rem",
                }}
              >
                Where to Buy
              </p>
              <h1
                className="text-display"
                style={{
                  color: "var(--color-cream)",
                  marginBottom: "1.5rem",
                  lineHeight: 1.05,
                }}
              >
                Get Kindred delivered
                <br />
                to your door
              </h1>
              <p
                className="text-body-lg"
                style={{
                  color: "var(--color-sand)",
                  maxWidth: "32rem",
                  marginInline: "auto",
                  marginBottom: "3rem",
                  opacity: 0.85,
                }}
              >
                Shop our full range online with free delivery on orders
                over RM150. Or find us at a stockist near you.
              </p>
              <a
                href="https://shop.kindred.my"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shop"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "1rem 2.5rem",
                  backgroundColor: "var(--color-terracotta)",
                  color: "var(--color-cream)",
                  borderRadius: "9999px",
                  fontSize: "1rem",
                  fontWeight: 500,
                  letterSpacing: "0.02em",
                  textDecoration: "none",
                  transition: "opacity 0.25s ease, transform 0.25s ease",
                }}
              >
                Shop Online
                <ArrowUpRight size={18} />
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── Stockist Directory ── */}
      <section style={{ backgroundColor: "var(--color-cream)" }}>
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
                Stockists
              </p>
              <h2
                className="text-h2"
                style={{
                  color: "var(--color-ink)",
                  marginBottom: "0.75rem",
                }}
              >
                Find us near you
              </h2>
              <p
                style={{
                  color: "var(--color-stone)",
                  fontSize: "1rem",
                }}
              >
                Visit one of our retail partners across Malaysia.
              </p>
            </div>
          </AnimatedSection>

          {/* Filter Pills */}
          <AnimatedSection>
            <nav
              aria-label="Filter by state"
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "0.625rem",
                marginBottom: "3rem",
              }}
            >
              {states.map((state) => (
                <button
                  key={state}
                  onClick={() => setActiveState(state)}
                  style={{
                    padding: "0.5rem 1.25rem",
                    borderRadius: "9999px",
                    fontSize: "0.8125rem",
                    fontWeight: 500,
                    letterSpacing: "0.025em",
                    border:
                      activeState === state
                        ? "1.5px solid var(--color-ink)"
                        : "1.5px solid var(--color-border)",
                    backgroundColor:
                      activeState === state
                        ? "var(--color-ink)"
                        : "transparent",
                    color:
                      activeState === state
                        ? "var(--color-cream)"
                        : "var(--color-stone)",
                    cursor: "pointer",
                    transition: "all 0.25s ease",
                  }}
                >
                  {state}
                </button>
              ))}
            </nav>
          </AnimatedSection>

          {/* Results Count */}
          <AnimatedSection>
            <p
              style={{
                fontSize: "0.875rem",
                color: "var(--color-warm-gray)",
                marginBottom: "1.5rem",
              }}
            >
              {filteredStockists.length}{" "}
              {filteredStockists.length === 1 ? "location" : "locations"}
              {activeState !== "All States" && ` in ${activeState}`}
            </p>
          </AnimatedSection>

          {/* Stockist Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

            {filteredStockists.map((stockist, index) => {
              const TypeIcon = typeIcons[stockist.type] || Store;
              const badgeColor = typeColors[stockist.type] || "var(--color-stone)";

              return (
                <AnimatedSection key={stockist.name} delay={index * 60}>
                  <article
                    style={{
                      padding: "2rem",
                      backgroundColor: "var(--color-cream-dark)",
                      borderRadius: "0.75rem",
                      border: "1px solid var(--color-border)",
                      transition:
                        "border-color 0.3s ease, box-shadow 0.3s ease",
                      height: "100%",
                    }}
                  >
                    {/* Header */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        justifyContent: "space-between",
                        gap: "1rem",
                        marginBottom: "1.25rem",
                      }}
                    >
                      <h3
                        className="text-h4"
                        style={{
                          color: "var(--color-ink)",
                          flex: 1,
                        }}
                      >
                        {stockist.name}
                      </h3>
                      {/* Type badge */}
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.375rem",
                          padding: "0.25rem 0.75rem",
                          borderRadius: "9999px",
                          fontSize: "0.6875rem",
                          fontWeight: 500,
                          letterSpacing: "0.04em",
                          textTransform: "uppercase",
                          color: badgeColor,
                          backgroundColor: `color-mix(in srgb, ${badgeColor} 10%, transparent)`,
                          border: `1px solid color-mix(in srgb, ${badgeColor} 20%, transparent)`,
                          flexShrink: 0,
                        }}
                      >
                        <TypeIcon size={12} />
                        {stockist.type}
                      </span>
                    </div>

                    {/* Details */}
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.625rem",
                        marginBottom: "1.25rem",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "0.625rem",
                          color: "var(--color-stone)",
                          fontSize: "0.875rem",
                          lineHeight: 1.5,
                        }}
                      >
                        <MapPin
                          size={15}
                          style={{
                            flexShrink: 0,
                            marginTop: "0.125rem",
                            color: "var(--color-warm-gray)",
                          }}
                          strokeWidth={1.5}
                        />
                        {stockist.address}
                      </div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.625rem",
                          color: "var(--color-stone)",
                          fontSize: "0.875rem",
                        }}
                      >
                        <Clock
                          size={15}
                          style={{
                            flexShrink: 0,
                            color: "var(--color-warm-gray)",
                          }}
                          strokeWidth={1.5}
                        />
                        {stockist.hours}
                      </div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.625rem",
                          color: "var(--color-stone)",
                          fontSize: "0.875rem",
                        }}
                      >
                        <Phone
                          size={15}
                          style={{
                            flexShrink: 0,
                            color: "var(--color-warm-gray)",
                          }}
                          strokeWidth={1.5}
                        />
                        <a
                          href={`tel:${stockist.phone.replace(/\s/g, "")}`}
                          style={{
                            color: "inherit",
                            textDecoration: "none",
                            borderBottom: "1px solid var(--color-border)",
                            transition: "border-color 0.2s",
                          }}
                        >
                          {stockist.phone}
                        </a>
                      </div>
                    </div>

                    {/* Products Carried */}
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "0.375rem",
                      }}
                    >
                      {stockist.productsCarried.map((product) => (
                        <span
                          key={product}
                          style={{
                            padding: "0.25rem 0.625rem",
                            borderRadius: "9999px",
                            fontSize: "0.6875rem",
                            color: "var(--color-earth)",
                            backgroundColor: "var(--color-sand)",
                            border: "1px solid var(--color-border)",
                          }}
                        >
                          {product}
                        </span>
                      ))}
                    </div>
                  </article>
                </AnimatedSection>
              );
            })}
          </div>

          {/* Empty state */}
          {filteredStockists.length === 0 && (
            <AnimatedSection>
              <div
                style={{
                  textAlign: "center",
                  padding: "5rem 2rem",
                  color: "var(--color-stone)",
                }}
              >
                <p
                  className="text-h3"
                  style={{
                    color: "var(--color-ink)",
                    marginBottom: "0.75rem",
                  }}
                >
                  No stockists yet in this state
                </p>
                <p
                  style={{
                    fontSize: "1rem",
                    lineHeight: 1.6,
                    marginBottom: "1.5rem",
                  }}
                >
                  We&rsquo;re expanding. In the meantime, order online
                  with free delivery nationwide.
                </p>
                <a
                  href="https://shop.kindred.my"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  Shop Online
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </AnimatedSection>
          )}
        </div>
      </section>

      {/* ── Become a Stockist CTA ── */}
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
              <p
                className="text-label"
                style={{
                  color: "var(--color-earth)",
                  marginBottom: "1rem",
                }}
              >
                For Retailers
              </p>
              <h2
                className="text-h2"
                style={{
                  color: "var(--color-ink)",
                  marginBottom: "1rem",
                  fontFamily: "var(--font-display)",
                }}
              >
                Carry Kindred in your store
              </h2>
              <p
                style={{
                  color: "var(--color-stone)",
                  fontSize: "1rem",
                  lineHeight: 1.7,
                  marginBottom: "2rem",
                }}
              >
                We partner with retailers who share our commitment to
                quality and transparency. Get in touch to learn about
                wholesale pricing and terms.
              </p>
              <a href="/contact" className="btn-secondary">
                Contact Us
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Responsive grid */}
    </div>
  );
}
