import { AnimatedSection } from "@/components/ui/animated-section";
import { Timer, Leaf, ShieldCheck, Heart } from "lucide-react";

const standards = [
  {
    icon: Timer,
    number: "18",
    unit: "hours",
    title: "Slow-Baked",
    description: "Low & slow at 90°C to preserve nutrients",
  },
  {
    icon: Leaf,
    number: "100%",
    unit: "",
    title: "Ethically Sourced",
    description: "Free-range, grass-fed, wild-caught — always",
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
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, var(--color-cream) 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="container-wide relative z-10">
        <AnimatedSection className="text-center mb-16 lg:mb-20">
          <p className="text-label mb-4">Our standards</p>
          <h2 className="text-h2 max-w-3xl mx-auto">
            We believe dogs deserve food made with{" "}
            <span className="italic text-[var(--color-terracotta-light)]">
              the same care
            </span>{" "}
            we'd want for ourselves.
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {standards.map((item, i) => (
            <AnimatedSection
              key={item.title}
              delay={i * 120}
              className="text-center"
            >
              <div className="w-14 h-14 rounded-full bg-[var(--color-bark)] flex items-center justify-center mx-auto mb-5">
                <item.icon className="w-6 h-6 text-[var(--color-terracotta-light)]" />
              </div>
              <div className="mb-3">
                <span className="font-[family-name:var(--font-display)] text-[clamp(2.5rem,4vw,3.5rem)] font-light leading-none">
                  {item.number}
                </span>
                {item.unit && (
                  <span className="text-[var(--color-warm-gray)] text-sm ml-1">
                    {item.unit}
                  </span>
                )}
              </div>
              <h3 className="text-h4 text-[var(--color-cream)] mb-2">
                {item.title}
              </h3>
              <p className="text-[var(--text-small)] text-[var(--color-stone)]">
                {item.description}
              </p>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
