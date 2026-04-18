import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowUpRight,
  Heart,
  Shield,
  Sparkles,
  Zap,
  Brain,
  Bone,
  Leaf,
  Flame,
  Award,
  ArrowLeft,
} from "lucide-react";
import { products, type Product } from "@/data/products";
import { AccordionItem } from "@/components/ui/accordion";
import { AnimatedSection } from "@/components/ui/animated-section";
import { ImageGallery } from "@/components/ui/image-gallery";
import { ProductCard } from "@/components/ui/product-card";

/* ------------------------------------------------
   Icon Resolver
   ------------------------------------------------ */
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  heart: Heart,
  shield: Shield,
  sparkles: Sparkles,
  zap: Zap,
  brain: Brain,
  bone: Bone,
  leaf: Leaf,
  flame: Flame,
  award: Award,
};

function BenefitIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = iconMap[name] ?? Sparkles;
  return <Icon className={className} />;
}

/* ------------------------------------------------
   Static Params & Metadata
   ------------------------------------------------ */
export function generateStaticParams() {
  return products.map((p) => ({ handle: p.handle }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle } = await params;
  const product = products.find((p) => p.handle === handle);
  if (!product) return {};

  return {
    title: `${product.name} | Kindred`,
    description: product.shortDescription,
    openGraph: {
      title: `${product.name} | Kindred`,
      description: product.shortDescription,
      images: product.images[0] ? [{ url: product.images[0] }] : [],
    },
  };
}

/* ------------------------------------------------
   Page Component
   ------------------------------------------------ */
export default async function ProductPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const product = products.find((p) => p.handle === handle);
  if (!product) notFound();

  const related = products
    .filter((p) => p.category === product.category && p.handle !== handle)
    .slice(0, 3);

  return (
    <main className="page-enter">
      {/* ── Back link ── */}
      <div className="container-wide pt-8 pb-4">
        <Link
          href="/foods"
          className="inline-flex items-center gap-2 text-[var(--color-stone)] hover:text-[var(--color-terracotta)] transition-colors duration-300 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300" />
          <span className="text-label">All Foods</span>
        </Link>
      </div>

      {/* ── Hero: two-column PDP ── */}
      <section className="container-wide pb-[var(--space-section)]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left — Gallery */}
          <AnimatedSection className="lg:sticky lg:top-8 lg:self-start">
            <ImageGallery images={product.images} alt={product.name} />
          </AnimatedSection>

          {/* Right — Product info */}
          <AnimatedSection delay={120}>
            <div className="flex flex-col gap-10">
              {/* Badges */}
              {product.badges.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {product.badges.map((badge) => (
                    <span
                      key={badge}
                      className="text-[var(--text-caption)] font-medium tracking-wide uppercase px-3 py-1.5 rounded-full border border-[var(--color-terracotta)]/30 text-[var(--color-terracotta)] bg-[var(--color-terracotta)]/5"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              )}

              {/* Name & tagline */}
              <div>
                <h1 className="text-h1 text-[var(--color-ink)] mb-4">
                  {product.name}
                </h1>
                <p className="text-body-lg text-[var(--color-stone)] max-w-lg">
                  {product.tagline}
                </p>
              </div>

              {/* Key facts grid — 2x2 */}
              <div className="grid grid-cols-2 gap-px bg-[var(--color-border)] rounded-[var(--radius-lg)] overflow-hidden">
                {product.keyFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="bg-[var(--color-cream)] p-5 flex flex-col gap-1.5"
                  >
                    <span className="text-label text-[var(--color-warm-gray)]">
                      {fact.label}
                    </span>
                    <span className="text-h4 text-[var(--color-ink)]">
                      {fact.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Core benefits row — 4 icons */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {product.benefits.map((benefit) => (
                  <div
                    key={benefit.label}
                    className="flex flex-col items-center text-center gap-2 p-4 rounded-[var(--radius-lg)] bg-[var(--color-cream-dark)]/60"
                  >
                    <div className="w-10 h-10 rounded-full bg-[var(--color-terracotta)]/10 flex items-center justify-center">
                      <BenefitIcon
                        name={benefit.icon}
                        className="w-5 h-5 text-[var(--color-terracotta)]"
                      />
                    </div>
                    <span className="text-[var(--text-caption)] font-medium text-[var(--color-earth)] leading-tight">
                      {benefit.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Pack sizes */}
              <div>
                <span className="text-label text-[var(--color-warm-gray)] mb-3 block">
                  Pack Sizes
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.packSizes.map((size) => (
                    <span
                      key={size}
                      className="px-4 py-2 rounded-full border border-[var(--color-border)] text-[var(--color-earth)] text-[var(--text-small)] font-medium hover:border-[var(--color-terracotta)] hover:text-[var(--color-terracotta)] transition-colors duration-300 cursor-default"
                    >
                      {size}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="flex flex-col gap-3 pt-2">
                <a
                  href={`https://shop.kindred.my/products/${product.handle}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shop inline-flex items-center justify-center gap-3 w-full"
                >
                  <span>Shop this food</span>
                  <ArrowUpRight className="w-5 h-5" />
                </a>
                <p className="text-center text-[var(--text-caption)] text-[var(--color-warm-gray)]">
                  Also available at{" "}
                  <Link
                    href="/where-to-buy"
                    className="underline underline-offset-2 hover:text-[var(--color-terracotta)] transition-colors"
                  >
                    stockists near you
                  </Link>
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── Accordions ── */}
      <section className="container-wide section-spacing border-t border-[var(--color-border)]">
        <AnimatedSection>
          <div className="max-w-3xl mx-auto">
            <AccordionItem title="Our Story" defaultOpen>
              <p className="text-body-lg text-[var(--color-stone)] leading-relaxed">
                {product.story}
              </p>
            </AccordionItem>

            <AccordionItem title="Full Ingredients">
              <p className="text-body-lg text-[var(--color-stone)] leading-relaxed">
                {product.ingredients}
              </p>
            </AccordionItem>

            <AccordionItem title="Guaranteed Analysis">
              <div className="flex flex-col gap-3">
                {product.guaranteedAnalysis.split("|").map((item) => {
                  const trimmed = item.trim();
                  const [label, value] = trimmed.split(":").map((s) => s.trim());
                  return (
                    <div
                      key={label}
                      className="flex justify-between items-center py-3 border-b border-[var(--color-border)] last:border-0"
                    >
                      <span className="text-[var(--color-earth)] font-medium">
                        {label}
                      </span>
                      <span className="text-[var(--color-stone)]">{value}</span>
                    </div>
                  );
                })}
              </div>
            </AccordionItem>

            <AccordionItem title="Feeding Guide">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-[var(--color-border)]">
                      <th className="text-label text-[var(--color-warm-gray)] pb-3 pr-8">
                        Weight
                      </th>
                      <th className="text-label text-[var(--color-warm-gray)] pb-3">
                        Daily Amount
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {product.feedingGuide.map((row) => (
                      <tr
                        key={row.weight}
                        className="border-b border-[var(--color-border)] last:border-0"
                      >
                        <td className="py-3.5 pr-8 text-[var(--color-earth)] font-medium">
                          {row.weight}
                        </td>
                        <td className="py-3.5 text-[var(--color-stone)]">
                          {row.dailyGrams}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </AccordionItem>
          </div>
        </AnimatedSection>
      </section>

      {/* ── Related Products ── */}
      {related.length > 0 && (
        <section className="container-wide section-spacing border-t border-[var(--color-border)]">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="text-label text-[var(--color-terracotta)] mb-4 block">
                You might also like
              </span>
              <h2 className="text-h2 text-[var(--color-ink)]">
                More from {product.category === "dry" ? "Dry Food" : product.category === "freeze-dried" ? "Freeze-Dried" : product.category === "treats" ? "Treats" : "Supplements"}
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {related.map((p, i) => (
              <AnimatedSection key={p.handle} delay={i * 100}>
                <ProductCard product={p} index={i} />
              </AnimatedSection>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
