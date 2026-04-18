import { products } from "@/data/products";
import { ProductCard } from "@/components/ui/product-card";
import { AnimatedSection } from "@/components/ui/animated-section";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FeaturedProducts() {
  const featured = products.filter((p) => p.badges.length > 0).slice(0, 3);

  return (
    <section className="section-spacing bg-[var(--color-cream-dark)]">
      <div className="container-wide">
        <AnimatedSection className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-14">
          <div>
            <p className="text-label text-[var(--color-terracotta)] mb-4">
              Featured
            </p>
            <h2 className="text-h2">
              What pet parents
              <br className="hidden md:block" />
              <span className="italic"> are loving.</span>
            </h2>
          </div>
          <Link
            href="/foods"
            className="inline-flex items-center gap-2 text-[var(--text-small)] font-medium text-[var(--color-earth)] hover:text-[var(--color-terracotta)] transition-colors group"
          >
            View all foods
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {featured.map((product, i) => (
            <AnimatedSection key={product.handle} delay={i * 120}>
              <ProductCard product={product} index={i} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
