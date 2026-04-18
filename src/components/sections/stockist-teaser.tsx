import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { AnimatedSection } from "@/components/ui/animated-section";

export function StockistTeaser() {
  return (
    <section className="section-spacing bg-[var(--color-cream-dark)]">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          {/* Image side */}
          <AnimatedSection className="image-reveal aspect-[4/3] lg:aspect-[3/4] lg:max-h-[600px] relative">
            <img
              src="https://images.unsplash.com/photo-1535930749574-1399327ce78f?w=800&q=80"
              alt="Happy dog with owner at a pet store"
              className="w-full h-full object-cover"
            />
            {/* Floating badge */}
            <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm rounded-xl px-5 py-3 shadow-lg">
              <p className="text-[11px] font-medium tracking-wider uppercase text-[var(--color-terracotta)] mb-0.5">Available at</p>
              <p className="text-sm font-[family-name:var(--font-display)] font-medium text-[var(--color-ink)]">20+ stores across Malaysia</p>
            </div>
          </AnimatedSection>

          {/* Content side */}
          <AnimatedSection delay={200} className="lg:py-8">
            <p className="text-label text-[var(--color-terracotta)] mb-4">
              Where to buy
            </p>
            <h2 className="text-h2 mb-6">
              Find Kindred near you — or shop from home.
            </h2>
            <p className="text-body-lg text-[var(--color-stone)] mb-8 max-w-lg">
              Available at select pet stores and veterinary clinics across
              Malaysia. Or shop the full range online with free delivery over RM
              80.
            </p>

            <div className="flex items-center gap-3 text-[var(--color-earth)] mb-10">
              <div className="w-8 h-8 rounded-full bg-[var(--color-terracotta)]/10 flex items-center justify-center">
                <MapPin className="w-4 h-4 text-[var(--color-terracotta)]" />
              </div>
              <span className="text-sm">KL, Selangor, Penang, Johor & more</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://shop.kindred.my"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shop"
              >
                Shop Online
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <Link href="/where-to-buy" className="btn-secondary">
                Find a Store
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
