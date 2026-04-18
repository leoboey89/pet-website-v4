import Link from "next/link";
import { Bone, Snowflake, Cookie, Pill } from "lucide-react";
import { AnimatedSection } from "@/components/ui/animated-section";

const categories = [
  {
    href: "/foods?category=dry",
    icon: Bone,
    label: "Slow-Baked Dry Food",
    description: "18-hour slow-baked kibble",
    accent: "#C4704B",
  },
  {
    href: "/foods?category=freeze-dried",
    icon: Snowflake,
    label: "Air-Dried & Freeze-Dried",
    description: "Raw nutrition, convenient format",
    accent: "#7A8B6F",
  },
  {
    href: "/foods?category=treats",
    icon: Cookie,
    label: "Treats & Chews",
    description: "Single-ingredient rewards",
    accent: "#C4A265",
  },
  {
    href: "/foods?category=supplements",
    icon: Pill,
    label: "Supplements",
    description: "Gut health & daily wellness",
    accent: "#5C5147",
  },
];

export function CategoryNav() {
  return (
    <section className="section-spacing bg-[var(--color-bg)]">
      <div className="container-wide">
        <AnimatedSection className="text-center mb-14 lg:mb-20">
          <p className="text-label text-[var(--color-terracotta)] mb-4">
            What we make
          </p>
          <h2 className="text-h2 max-w-2xl mx-auto">
            Four ways to nourish.
            <br />
            <span className="italic">One standard of care.</span>
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 max-w-5xl mx-auto">
          {categories.map((cat, i) => (
            <AnimatedSection key={cat.href} delay={i * 100}>
              <Link
                href={cat.href}
                className="group relative flex flex-col items-center text-center p-7 lg:p-9 rounded-[var(--radius-xl)] bg-white border border-[var(--color-sand)]/40 card-hover overflow-hidden"
              >
                {/* Hover accent line */}
                <div
                  className="absolute top-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
                  style={{ backgroundColor: cat.accent }}
                />

                <div
                  className="w-14 h-14 lg:w-16 lg:h-16 rounded-2xl flex items-center justify-center mb-5 transition-all duration-500 group-hover:scale-110 group-hover:rounded-xl"
                  style={{
                    backgroundColor: `${cat.accent}14`,
                  }}
                >
                  <cat.icon
                    className="w-6 h-6 lg:w-7 lg:h-7 transition-colors duration-300"
                    style={{ color: cat.accent }}
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-base lg:text-lg font-medium mb-1.5 leading-snug text-[var(--color-ink)]">
                  {cat.label}
                </h3>
                <p className="text-[12px] text-[var(--color-stone)] leading-relaxed">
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
