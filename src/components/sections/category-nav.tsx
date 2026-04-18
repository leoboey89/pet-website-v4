import Link from "next/link";
import { Bone, Snowflake, Cookie, Pill } from "lucide-react";
import { AnimatedSection } from "@/components/ui/animated-section";

const categories = [
  {
    href: "/foods?category=dry",
    icon: Bone,
    label: "Slow-Baked\nDry Food",
    description: "18-hour slow-baked kibble",
    color: "var(--color-terracotta)",
  },
  {
    href: "/foods?category=freeze-dried",
    icon: Snowflake,
    label: "Air-Dried &\nFreeze-Dried",
    description: "Raw nutrition, convenient format",
    color: "var(--color-sage)",
  },
  {
    href: "/foods?category=treats",
    icon: Cookie,
    label: "Treats\n& Chews",
    description: "Single-ingredient rewards",
    color: "var(--color-gold)",
  },
  {
    href: "/foods?category=supplements",
    icon: Pill,
    label: "Daily\nSupplements",
    description: "Gut health & wellness",
    color: "var(--color-earth)",
  },
];

export function CategoryNav() {
  return (
    <section className="section-spacing bg-[var(--color-bg)]">
      <div className="container-wide">
        <AnimatedSection className="text-center mb-16">
          <p className="text-label text-[var(--color-terracotta)] mb-4">
            What we make
          </p>
          <h2 className="text-h2 max-w-2xl mx-auto">
            Four ways to nourish. One standard of care.
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {categories.map((cat, i) => (
            <AnimatedSection key={cat.href} delay={i * 100}>
              <Link
                href={cat.href}
                className="group flex flex-col items-center text-center p-8 lg:p-10 rounded-[var(--radius-xl)] bg-white border border-[var(--color-sand)]/50 card-hover"
              >
                <div
                  className="w-16 h-16 lg:w-20 lg:h-20 rounded-full flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundColor: `color-mix(in srgb, ${cat.color} 12%, transparent)` }}
                >
                  <cat.icon
                    className="w-7 h-7 lg:w-8 lg:h-8 transition-colors duration-300"
                    style={{ color: cat.color }}
                  />
                </div>
                <h3 className="text-h4 mb-2 whitespace-pre-line leading-tight">
                  {cat.label}
                </h3>
                <p className="text-[var(--text-small)] text-[var(--color-stone)]">
                  {cat.description}
                </p>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
