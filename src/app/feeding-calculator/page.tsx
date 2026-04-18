"use client";

import { useState } from "react";
import Link from "next/link";
import { Calculator, Dog, ArrowRight, Scale } from "lucide-react";
import { products } from "@/data/products";
import { AnimatedSection } from "@/components/ui/animated-section";

type LifeStage = "puppy" | "adult" | "senior";
type ActivityLevel = "low" | "moderate" | "active" | "very-active";

const lifeStageOptions: { value: LifeStage; label: string; icon: string }[] = [
  { value: "puppy", label: "Puppy", icon: "🐾" },
  { value: "adult", label: "Adult", icon: "🐕" },
  { value: "senior", label: "Senior", icon: "🦮" },
];

const activityOptions: {
  value: ActivityLevel;
  label: string;
  description: string;
}[] = [
  { value: "low", label: "Low", description: "Short daily walks" },
  { value: "moderate", label: "Moderate", description: "Regular walks & play" },
  { value: "active", label: "Active", description: "Long hikes & running" },
  {
    value: "very-active",
    label: "Very Active",
    description: "Working or sport dog",
  },
];

const lifeStageMultiplier: Record<LifeStage, number> = {
  puppy: 1.5,
  adult: 1.0,
  senior: 0.8,
};

const activityMultiplier: Record<ActivityLevel, number> = {
  low: 0.8,
  moderate: 1.0,
  active: 1.2,
  "very-active": 1.4,
};

function calculateDailyGrams(
  weight: number,
  lifeStage: LifeStage,
  activity: ActivityLevel
): number {
  const base = weight * 2.5;
  const result = base * lifeStageMultiplier[lifeStage] * activityMultiplier[activity];
  return Math.round(result / 5) * 5;
}

function getRecommendedProducts(lifeStage: LifeStage) {
  const foodProducts = products.filter(
    (p) => p.category === "dry" || p.category === "freeze-dried"
  );

  if (lifeStage === "puppy") {
    const puppyProducts = foodProducts.filter(
      (p) =>
        p.lifeStage.toLowerCase().includes("puppy") ||
        p.lifeStage.toLowerCase().includes("all")
    );
    return puppyProducts.slice(0, 3);
  }

  if (lifeStage === "senior") {
    const seniorProducts = foodProducts.filter(
      (p) =>
        p.lifeStage.toLowerCase().includes("senior") ||
        p.lifeStage.toLowerCase().includes("all") ||
        p.lifeStage.toLowerCase().includes("adult")
    );
    return seniorProducts.slice(0, 3);
  }

  return foodProducts
    .filter(
      (p) =>
        p.lifeStage.toLowerCase().includes("adult") ||
        p.lifeStage.toLowerCase().includes("all")
    )
    .slice(0, 3);
}

export default function FeedingCalculatorPage() {
  const [weight, setWeight] = useState(15);
  const [lifeStage, setLifeStage] = useState<LifeStage>("adult");
  const [activity, setActivity] = useState<ActivityLevel>("moderate");
  const [showResults, setShowResults] = useState(false);

  const dailyGrams = calculateDailyGrams(weight, lifeStage, activity);
  const recommendedProducts = getRecommendedProducts(lifeStage);

  function handleCalculate() {
    setShowResults(true);
  }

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
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  marginBottom: "1.5rem",
                }}
              >
                <Calculator
                  size={20}
                  style={{ color: "var(--color-terracotta)" }}
                />
                <p
                  className="text-label"
                  style={{
                    color: "var(--color-terracotta)",
                    margin: 0,
                  }}
                >
                  Personalised Nutrition
                </p>
              </div>
              <h1 className="text-h1" style={{ marginBottom: "1.5rem" }}>
                Feeding Calculator
              </h1>
              <p
                className="text-body-lg"
                style={{
                  color: "var(--color-stone)",
                  maxWidth: "36rem",
                  marginInline: "auto",
                }}
              >
                Every dog is unique. Enter your dog&apos;s details below and
                we&apos;ll recommend the perfect daily portion to keep them
                healthy and thriving.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Calculator Form */}
      <section style={{ backgroundColor: "var(--color-cream-dark)" }}>
        <div className="container-narrow section-spacing">
          <AnimatedSection>
            <div
              style={{
                backgroundColor: "white",
                borderRadius: "1rem",
                padding: "2.5rem",
                boxShadow: "0 1px 3px rgba(0,0,0,0.04), 0 8px 24px rgba(0,0,0,0.06)",
                border: "1px solid var(--color-border)",
              }}
            >
              {/* Weight Input */}
              <div style={{ marginBottom: "2.5rem" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    marginBottom: "1rem",
                  }}
                >
                  <Scale
                    size={18}
                    style={{ color: "var(--color-terracotta)" }}
                  />
                  <label className="text-label" htmlFor="weight-slider">
                    Weight
                  </label>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1.5rem",
                  }}
                >
                  <div style={{ flex: 1, position: "relative" }}>
                    <input
                      id="weight-slider"
                      type="range"
                      min={1}
                      max={50}
                      step={0.5}
                      value={weight}
                      onChange={(e) => {
                        setWeight(parseFloat(e.target.value));
                        setShowResults(false);
                      }}
                      style={{
                        width: "100%",
                        height: "6px",
                        appearance: "none",
                        WebkitAppearance: "none",
                        background: `linear-gradient(to right, var(--color-terracotta) 0%, var(--color-terracotta) ${((weight - 1) / 49) * 100}%, var(--color-sand) ${((weight - 1) / 49) * 100}%, var(--color-sand) 100%)`,
                        borderRadius: "3px",
                        outline: "none",
                        cursor: "pointer",
                      }}
                    />
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginTop: "0.5rem",
                        fontSize: "0.75rem",
                        color: "var(--color-stone)",
                      }}
                    >
                      <span>1 kg</span>
                      <span>50 kg</span>
                    </div>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      gap: "0.25rem",
                      minWidth: "5.5rem",
                    }}
                  >
                    <input
                      type="number"
                      min={1}
                      max={50}
                      step={0.5}
                      value={weight}
                      onChange={(e) => {
                        const val = parseFloat(e.target.value);
                        if (!isNaN(val) && val >= 1 && val <= 50) {
                          setWeight(val);
                          setShowResults(false);
                        }
                      }}
                      style={{
                        width: "3.5rem",
                        padding: "0.5rem",
                        fontSize: "1.25rem",
                        fontWeight: 600,
                        textAlign: "center",
                        border: "1px solid var(--color-border)",
                        borderRadius: "0.5rem",
                        color: "var(--color-ink)",
                        background: "var(--color-cream)",
                        outline: "none",
                      }}
                    />
                    <span
                      style={{
                        fontSize: "0.875rem",
                        color: "var(--color-stone)",
                        fontWeight: 500,
                      }}
                    >
                      kg
                    </span>
                  </div>
                </div>
              </div>

              {/* Life Stage Select */}
              <div style={{ marginBottom: "2.5rem" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    marginBottom: "1rem",
                  }}
                >
                  <Dog
                    size={18}
                    style={{ color: "var(--color-terracotta)" }}
                  />
                  <span className="text-label">Life Stage</span>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: "0.75rem",
                  }}
                >
                  {lifeStageOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => {
                        setLifeStage(option.value);
                        setShowResults(false);
                      }}
                      style={{
                        padding: "1rem",
                        borderRadius: "0.75rem",
                        border:
                          lifeStage === option.value
                            ? "2px solid var(--color-terracotta)"
                            : "1px solid var(--color-border)",
                        backgroundColor:
                          lifeStage === option.value
                            ? "var(--color-terracotta-light)"
                            : "white",
                        cursor: "pointer",
                        textAlign: "center",
                        transition: "all 0.2s ease",
                      }}
                    >
                      <div
                        style={{
                          fontSize: "1.5rem",
                          marginBottom: "0.375rem",
                        }}
                      >
                        {option.icon}
                      </div>
                      <div
                        style={{
                          fontSize: "0.875rem",
                          fontWeight: lifeStage === option.value ? 600 : 500,
                          color:
                            lifeStage === option.value
                              ? "var(--color-terracotta)"
                              : "var(--color-ink)",
                        }}
                      >
                        {option.label}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Activity Level Select */}
              <div style={{ marginBottom: "2.5rem" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    marginBottom: "1rem",
                  }}
                >
                  <span className="text-label">Activity Level</span>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, 1fr)",
                    gap: "0.75rem",
                  }}
                >
                  {activityOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => {
                        setActivity(option.value);
                        setShowResults(false);
                      }}
                      style={{
                        padding: "1rem 1.25rem",
                        borderRadius: "0.75rem",
                        border:
                          activity === option.value
                            ? "2px solid var(--color-terracotta)"
                            : "1px solid var(--color-border)",
                        backgroundColor:
                          activity === option.value
                            ? "var(--color-terracotta-light)"
                            : "white",
                        cursor: "pointer",
                        textAlign: "left",
                        transition: "all 0.2s ease",
                      }}
                    >
                      <div
                        style={{
                          fontSize: "0.875rem",
                          fontWeight: activity === option.value ? 600 : 500,
                          color:
                            activity === option.value
                              ? "var(--color-terracotta)"
                              : "var(--color-ink)",
                          marginBottom: "0.25rem",
                        }}
                      >
                        {option.label}
                      </div>
                      <div
                        style={{
                          fontSize: "0.75rem",
                          color: "var(--color-stone)",
                        }}
                      >
                        {option.description}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Calculate Button */}
              <button
                type="button"
                className="btn-primary"
                onClick={handleCalculate}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.5rem",
                  fontSize: "1rem",
                }}
              >
                <Calculator size={18} />
                Calculate Daily Portion
              </button>
            </div>
          </AnimatedSection>

          {/* Results */}
          {showResults && (
            <AnimatedSection delay={100}>
              <div
                style={{
                  marginTop: "2rem",
                  backgroundColor: "white",
                  borderRadius: "1rem",
                  overflow: "hidden",
                  boxShadow:
                    "0 1px 3px rgba(0,0,0,0.04), 0 8px 24px rgba(0,0,0,0.06)",
                  border: "1px solid var(--color-border)",
                }}
              >
                {/* Result Header */}
                <div
                  style={{
                    backgroundColor: "var(--color-terracotta)",
                    padding: "2rem 2.5rem",
                    textAlign: "center",
                  }}
                >
                  <p
                    style={{
                      fontSize: "0.8125rem",
                      fontWeight: 500,
                      color: "rgba(255,255,255,0.8)",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      marginBottom: "0.5rem",
                    }}
                  >
                    Recommended Daily Portion
                  </p>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      justifyContent: "center",
                      gap: "0.375rem",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "3.5rem",
                        fontWeight: 700,
                        color: "white",
                        lineHeight: 1,
                      }}
                    >
                      {dailyGrams}
                    </span>
                    <span
                      style={{
                        fontSize: "1.25rem",
                        fontWeight: 500,
                        color: "rgba(255,255,255,0.85)",
                      }}
                    >
                      grams/day
                    </span>
                  </div>
                </div>

                {/* Result Details */}
                <div className="px-5 sm:px-10 py-8">
                  <div className="grid grid-cols-3 gap-4 sm:gap-6 mb-6">

                    <div style={{ textAlign: "center" }}>
                      <p
                        style={{
                          fontSize: "0.75rem",
                          color: "var(--color-stone)",
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                          marginBottom: "0.25rem",
                        }}
                      >
                        Per Meal (2x daily)
                      </p>
                      <p
                        style={{
                          fontSize: "1.25rem",
                          fontWeight: 600,
                          color: "var(--color-ink)",
                        }}
                      >
                        {Math.round(dailyGrams / 2)}g
                      </p>
                    </div>
                    <div style={{ textAlign: "center" }}>
                      <p
                        style={{
                          fontSize: "0.75rem",
                          color: "var(--color-stone)",
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                          marginBottom: "0.25rem",
                        }}
                      >
                        Weekly
                      </p>
                      <p
                        style={{
                          fontSize: "1.25rem",
                          fontWeight: 600,
                          color: "var(--color-ink)",
                        }}
                      >
                        {dailyGrams * 7}g
                      </p>
                    </div>
                    <div style={{ textAlign: "center" }}>
                      <p
                        style={{
                          fontSize: "0.75rem",
                          color: "var(--color-stone)",
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                          marginBottom: "0.25rem",
                        }}
                      >
                        Monthly
                      </p>
                      <p
                        style={{
                          fontSize: "1.25rem",
                          fontWeight: 600,
                          color: "var(--color-ink)",
                        }}
                      >
                        {((dailyGrams * 30) / 1000).toFixed(1)}kg
                      </p>
                    </div>
                  </div>

                  <div
                    style={{
                      padding: "1rem 1.25rem",
                      backgroundColor: "var(--color-cream)",
                      borderRadius: "0.5rem",
                      border: "1px solid var(--color-border)",
                    }}
                  >
                    <p
                      style={{
                        fontSize: "0.8125rem",
                        color: "var(--color-stone)",
                        lineHeight: 1.6,
                        margin: 0,
                      }}
                    >
                      This is a general guideline based on a {weight}kg{" "}
                      {lifeStage} dog with {activity.replace("-", " ")} activity.
                      Adjust portions based on your dog&apos;s body condition,
                      and consult your vet for specific dietary advice.
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          )}

          {/* Product Recommendations */}
          {showResults && (
            <AnimatedSection delay={250}>
              <div style={{ marginTop: "2rem" }}>
                <h2
                  className="text-h3"
                  style={{
                    textAlign: "center",
                    marginBottom: "0.5rem",
                  }}
                >
                  Recommended for Your{" "}
                  {lifeStage.charAt(0).toUpperCase() + lifeStage.slice(1)}
                </h2>
                <p
                  style={{
                    textAlign: "center",
                    color: "var(--color-stone)",
                    fontSize: "0.9375rem",
                    marginBottom: "1.5rem",
                  }}
                >
                  Premium recipes crafted for this life stage
                </p>

                <div
                  style={{
                    display: "grid",
                    gap: "1rem",
                  }}
                >
                  {recommendedProducts.map((product) => (
                    <Link
                      key={product.handle}
                      href={`/foods/${product.handle}`}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "1.25rem",
                        padding: "1.25rem 1.5rem",
                        backgroundColor: "white",
                        borderRadius: "0.75rem",
                        border: "1px solid var(--color-border)",
                        textDecoration: "none",
                        color: "inherit",
                        transition: "all 0.2s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor =
                          "var(--color-terracotta)";
                        e.currentTarget.style.boxShadow =
                          "0 2px 8px rgba(0,0,0,0.06)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor =
                          "var(--color-border)";
                        e.currentTarget.style.boxShadow = "none";
                      }}
                    >
                      <div
                        style={{
                          width: "3.5rem",
                          height: "3.5rem",
                          borderRadius: "0.5rem",
                          backgroundColor: "var(--color-cream)",
                          backgroundImage: `url(${product.images[0]})`,
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                          flexShrink: 0,
                        }}
                      />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p
                          style={{
                            fontWeight: 600,
                            fontSize: "0.9375rem",
                            color: "var(--color-ink)",
                            marginBottom: "0.125rem",
                          }}
                        >
                          {product.name}
                        </p>
                        <p
                          style={{
                            fontSize: "0.8125rem",
                            color: "var(--color-stone)",
                            margin: 0,
                          }}
                        >
                          {product.tagline}
                        </p>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.5rem",
                          flexShrink: 0,
                        }}
                      >
                        {product.badges[0] && (
                          <span
                            style={{
                              fontSize: "0.6875rem",
                              fontWeight: 600,
                              textTransform: "uppercase",
                              letterSpacing: "0.05em",
                              padding: "0.25rem 0.5rem",
                              borderRadius: "0.25rem",
                              backgroundColor: "var(--color-terracotta-light)",
                              color: "var(--color-terracotta)",
                            }}
                          >
                            {product.badges[0]}
                          </span>
                        )}
                        <ArrowRight
                          size={16}
                          style={{ color: "var(--color-stone)" }}
                        />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          )}
        </div>
      </section>

      {/* Slider Custom Styles */}
      <style>{`
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: var(--color-terracotta);
          cursor: pointer;
          border: 3px solid white;
          box-shadow: 0 1px 4px rgba(0,0,0,0.15);
          transition: transform 0.15s ease;
        }
        input[type="range"]::-webkit-slider-thumb:hover {
          transform: scale(1.15);
        }
        input[type="range"]::-moz-range-thumb {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: var(--color-terracotta);
          cursor: pointer;
          border: 3px solid white;
          box-shadow: 0 1px 4px rgba(0,0,0,0.15);
          transition: transform 0.15s ease;
        }
        input[type="range"]::-moz-range-thumb:hover {
          transform: scale(1.15);
        }
        input[type="number"]::-webkit-inner-spin-button,
        input[type="number"]::-webkit-outer-spin-button {
          opacity: 1;
        }
        input[type="number"]:focus {
          border-color: var(--color-terracotta) !important;
          box-shadow: 0 0 0 2px var(--color-terracotta-light);
        }
      `}</style>
    </main>
  );
}
