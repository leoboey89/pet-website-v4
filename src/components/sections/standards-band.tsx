import { AnimatedSection } from "@/components/ui/animated-section";
import { Timer, Leaf, ShieldCheck, Heart } from "lucide-react";

const standards = [
  {
    icon: Timer,
    number: "18",
    unit: "hrs",
    title: "Slow-Baked",
    description: "Low & slow at 90\u00B0C to preserve every nutrient",
  },
  {
    icon: Leaf,
    number: "100",
    unit: "%",
    title: "Ethically Sourced",
    description: "Free-range, grass-fed, wild-caught \u2014 always",
  },
  {
    icon: ShieldCheck,
    number: "0",
    unit: "",
    title: "Artificial Nasties",
    description: "No preservatives, no fillers, no compromises",
  },
  {
    icon: Heart,
    number: "1",
    unit: "",
    title: "Shared Mission",
    description: "Every bag supports animal welfare charities",
  },
];

export function StandardsBand() {
  return (
    <section className="section-dark section-spacing relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, var(--color-cream) 1px, transparent 0)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="container-wide relative z-10">
        <AnimatedSection className="text-center mb-16 lg:mb-24">
          <p className="text-label mb-5">Our standards</p>
          <h2 className="text-h2 max-w-3xl mx-auto leading-tight">
            We believe dogs deserve food made with{" "}
            <span className="italic text-[var(--color-terracotta-light)]">
              the same care
            </span>{" "}
            we&rsquo;d want for ourselves.
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10 max-w-5xl mx-auto">
          {standards.map((item, i) => (
            <AnimatedSection
              key={item.title}
              delay={i * 120}
              className="text-center"
            >
              <div className="w-12 h-12 rounded-full bg-[var(--color-charcoal)] border border-[var(--color-bark)] flex items-center justify-center mx-auto mb-6">
                <item.icon className="w-5 h-5 text-[var(--color-terracotta-light)]" strokeWidth={1.5} />
              </div>
              <div className="mb-3 flex items-baseline justify-center gap-0.5">
                <span className="font-[family-name:var(--font-display)] text-[clamp(2.75rem,5vw,4rem)] font-normal leading-none tracking-tight">
                  {item.number}
                </span>
                {item.unit && (
                  <span className="text-[var(--color-terracotta-light)] text-sm font-medium">
                    {item.unit}
                  </span>
                )}
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-base lg:text-lg font-medium text-[var(--color-cream)] mb-2">
                {item.title}
              </h3>
              <p className="text-[13px] text-[var(--color-stone)] leading-relaxed max-w-[200px] mx-auto">
                {item.description}
              </p>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
