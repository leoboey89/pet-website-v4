import { AnimatedSection } from "@/components/ui/animated-section";

const standards = [
  {
    number: "18",
    unit: "hrs",
    title: "Slow-Baked",
    description: "Low & slow at 90\u00B0C to preserve every nutrient",
  },
  {
    number: "100",
    unit: "%",
    title: "Ethically Sourced",
    description: "Free-range, grass-fed, wild-caught \u2014 always",
  },
  {
    number: "0",
    unit: "",
    title: "Artificial Nasties",
    description: "No preservatives, no fillers, no compromises",
  },
  {
    number: "1",
    unit: "",
    title: "Shared Mission",
    description: "Every bag supports animal welfare charities",
  },
];

export function StandardsBand() {
  return (
    <section className="section-dark relative overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, var(--color-cream) 1px, transparent 0)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      {/* Top gradient edge */}
      <div className="h-px bg-gradient-to-r from-transparent via-[var(--color-bark)] to-transparent" />

      <div className="container-wide relative z-10 py-24 lg:py-36">
        <AnimatedSection className="text-center mb-20 lg:mb-28">
          <p className="text-label mb-5">Our standards</p>
          <h2 className="text-h1 max-w-3xl mx-auto leading-[1.1]">
            We believe dogs deserve food made with{" "}
            <em className="not-italic text-[var(--color-terracotta-light)]">
              the same care
            </em>{" "}
            we&rsquo;d want for ourselves.
          </h2>
        </AnimatedSection>

        {/* Stats Grid */}
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-0">
            {standards.map((item, i) => (
              <AnimatedSection
                key={item.title}
                delay={i * 150}
                className="text-center px-4 py-8 lg:py-0 relative"
              >
                {/* Vertical divider */}
                {i > 0 && (
                  <div className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-20 bg-gradient-to-b from-transparent via-[var(--color-bark)] to-transparent" />
                )}

                <div className="mb-4 flex items-baseline justify-center gap-0">
                  <span className="font-[family-name:var(--font-display)] text-[clamp(3rem,6vw,4.5rem)] font-normal leading-none tracking-tight">
                    {item.number}
                  </span>
                  {item.unit && (
                    <span className="text-[var(--color-terracotta-light)] text-lg font-medium ml-0.5">
                      {item.unit}
                    </span>
                  )}
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-sm lg:text-base font-medium text-[var(--color-cream)] mb-2 tracking-wide">
                  {item.title}
                </h3>
                <p className="text-[12px] text-[var(--color-stone)] leading-relaxed max-w-[180px] mx-auto">
                  {item.description}
                </p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom gradient edge */}
      <div className="h-px bg-gradient-to-r from-transparent via-[var(--color-bark)] to-transparent" />
    </section>
  );
}
