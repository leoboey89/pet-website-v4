import Link from "next/link";
import { Bone, Snowflake, Cookie, Pill, ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/ui/animated-section";

const categories = [
  {
    href: "/foods?category=dry",
    icon: Bone,
    label: "Slow-Baked Dry Food",
    description: "18-hour slow-baked kibble with whole proteins and superfoods",
    accent: "#C4704B",
    accentLight: "#C4704B18",
    image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400&q=80",
  },
  {
    href: "/foods?category=freeze-dried",
    icon: Snowflake,
    label: "Air-Dried & Freeze-Dried",
    description: "Raw nutrition preserved in a convenient, shelf-stable format",
    accent: "#7A8B6F",
    accentLight: "#7A8B6F18",
    image: "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?w=400&q=80",
  },
  {
    href: "/foods?category=treats",
    icon: Cookie,
    label: "Treats & Chews",
    description: "Single-ingredient freeze-dried rewards for training and bonding",
    accent: "#C4A265",
    accentLight: "#C4A26518",
    image: "https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?w=400&q=80",
  },
  {
    href: "/foods?category=supplements",
    icon: Pill,
    label: "Supplements",
    description: "Probiotic and prebiotic blends for gut health and daily wellness",
    accent: "#5C5147",
    accentLight: "#5C514718",
    image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&q=80",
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 max-w-6xl mx-auto">
          {categories.map((cat, i) => (
            <AnimatedSection key={cat.href} delay={i * 100}>
              <Link
                href={cat.href}
                className="group relative flex flex-col rounded-[var(--radius-xl)] overflow-hidden card-hover border border-[var(--color-sand)]/40 bg-white h-full"
              >
                {/* Image strip */}
                <div className="h-32 sm:h-36 overflow-hidden relative">
                  <img
                    src={cat.image}
                    alt={cat.label}
                    className="w-full h-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent" />
                  {/* Icon badge */}
                  <div
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-11 h-11 rounded-xl flex items-center justify-center border-2 border-white shadow-md z-10 transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: cat.accent }}
                  >
                    <cat.icon className="w-5 h-5 text-white" strokeWidth={1.5} />
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col items-center text-center px-5 pt-8 pb-6 flex-1">
                  <h3 className="font-[family-name:var(--font-display)] text-base lg:text-[17px] font-medium mb-2 leading-snug text-[var(--color-ink)]">
                    {cat.label}
                  </h3>
                  <p className="text-[12px] text-[var(--color-stone)] leading-relaxed mb-4 line-clamp-2">
                    {cat.description}
                  </p>
                  <div className="mt-auto flex items-center gap-1 text-[11px] font-semibold tracking-wider uppercase text-[var(--color-earth)] group-hover:text-[var(--color-terracotta)] transition-colors">
                    Explore
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
