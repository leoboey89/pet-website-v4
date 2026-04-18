"use client";

import { useState } from "react";
import { products, categories } from "@/data/products";
import { AnimatedSection } from "@/components/ui/animated-section";
import { ProductCard } from "@/components/ui/product-card";
import Link from "next/link";

export default function FoodsPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((product) => product.category === activeCategory);

  return (
    <main className="page-enter">
      {/* Hero Banner */}
      <section
        style={{
          backgroundColor: "var(--color-cream)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div className="container-wide section-spacing">
          <AnimatedSection>
            <div className="max-w-3xl mx-auto text-center">
              <p
                className="text-label"
                style={{ color: "var(--color-terracotta)", marginBottom: "1rem" }}
              >
                Collection
              </p>
              <h1
                className="text-h1"
                style={{ color: "var(--color-ink)", marginBottom: "1.5rem" }}
              >
                Our Foods
              </h1>
              <p className="text-lg leading-relaxed text-[var(--color-stone)] max-w-xl mx-auto">
                Thoughtfully crafted recipes made with whole-food ingredients
                your dog was born to thrive on. No shortcuts, no compromises.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Filters + Grid */}
      <section style={{ backgroundColor: "var(--color-cream-dark)" }}>
        <div className="container-wide section-spacing">
          {/* Category Filter Pills */}
          <AnimatedSection>
            <nav
              aria-label="Product categories"
              className="flex flex-wrap justify-center gap-3 mb-14"
            >
              <button
                onClick={() => setActiveCategory("all")}
                className="px-6 py-2.5 rounded-full text-sm font-medium tracking-wide cursor-pointer transition-all duration-300"
                style={{
                  border:
                    activeCategory === "all"
                      ? "1.5px solid var(--color-ink)"
                      : "1.5px solid var(--color-border)",
                  backgroundColor:
                    activeCategory === "all"
                      ? "var(--color-ink)"
                      : "transparent",
                  color:
                    activeCategory === "all"
                      ? "var(--color-cream)"
                      : "var(--color-stone)",
                }}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() => setActiveCategory(cat.slug)}
                  className="px-6 py-2.5 rounded-full text-sm font-medium tracking-wide cursor-pointer transition-all duration-300"
                  style={{
                    border:
                      activeCategory === cat.slug
                        ? "1.5px solid var(--color-ink)"
                        : "1.5px solid var(--color-border)",
                    backgroundColor:
                      activeCategory === cat.slug
                        ? "var(--color-ink)"
                        : "transparent",
                    color:
                      activeCategory === cat.slug
                        ? "var(--color-cream)"
                        : "var(--color-stone)",
                  }}
                >
                  {cat.name}
                  <span className="ml-2 opacity-50 text-xs">{cat.count}</span>
                </button>
              ))}
            </nav>
          </AnimatedSection>

          {/* Results Count */}
          <AnimatedSection>
            <p className="text-sm text-[var(--color-warm-gray)] mb-8">
              {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "product" : "products"}
            </p>
          </AnimatedSection>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, index) => (
              <AnimatedSection key={product.handle} delay={index * 100}>
                <ProductCard product={product} />
              </AnimatedSection>
            ))}
          </div>

          {/* Empty State */}
          {filteredProducts.length === 0 && (
            <AnimatedSection>
              <div className="text-center py-20 text-[var(--color-stone)]">
                <p
                  className="text-h2"
                  style={{ color: "var(--color-ink)", marginBottom: "1rem" }}
                >
                  No products found
                </p>
                <p className="text-base leading-relaxed">
                  We&rsquo;re working on new recipes for this category.
                  Check back soon.
                </p>
              </div>
            </AnimatedSection>
          )}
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
            <div className="max-w-xl mx-auto text-center">
              <p
                className="text-label"
                style={{ color: "var(--color-earth)", marginBottom: "1rem" }}
              >
                Not sure where to start?
              </p>
              <h2
                className="text-h2"
                style={{ color: "var(--color-ink)", marginBottom: "1.25rem" }}
              >
                Find the right food for your dog
              </h2>
              <p className="text-base leading-relaxed text-[var(--color-stone)] mb-8">
                Every dog is different. Use our feeding calculator to find the
                perfect portion and recipe for your furry companion.
              </p>
              <Link href="/feeding-calculator" className="btn-primary">
                Feeding Calculator
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
}
