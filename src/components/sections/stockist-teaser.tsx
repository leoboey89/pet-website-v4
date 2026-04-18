import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { AnimatedSection } from "@/components/ui/animated-section";

export function StockistTeaser() {
  return (
    <section className="section-spacing bg-[var(--color-cream-dark)]">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image side */}
          <AnimatedSection className="image-reveal aspect-[4/3] lg:aspect-auto lg:h-full min-h-[400px]">
            <img
              src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=800&q=80"
              alt="Pet store interior"
              className="w-full h-full object-cover"
            />
          </AnimatedSection>

          {/* Content side */}
          <AnimatedSection delay={200} className="lg:py-8">
            <p className="text-label text-[var(--color-terracotta)] mb-4">
              Where to buy
            </p>
            <h2 className="text-h2 mb-6">
              Find Kindred near you — or shop from home.
            </h2>
            <p className="text-body-lg text-[var(--color-stone)] mb-8">
              Available at select pet stores and veterinary clinics across
              Malaysia. Or shop the full range online with free delivery over RM
              80.
            </p>

            <div className="flex items-center gap-3 text-[var(--color-earth)] mb-8 text-sm">
              <MapPin className="w-4 h-4 text-[var(--color-terracotta)]" />
              <span>Available in KL, Selangor, Penang, Johor & more</span>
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
