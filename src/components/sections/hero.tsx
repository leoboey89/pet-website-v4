"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-[var(--color-ink)]">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=1920&q=80"
            alt="Happy golden retriever in nature"
            className={`w-full h-full object-cover transition-all duration-[2000ms] ease-[var(--ease-out-expo)] ${
              isLoaded ? "scale-100 opacity-30" : "scale-110 opacity-0"
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-ink)]/40 via-transparent to-[var(--color-ink)]/80" />
        </div>

        {/* Content */}
        <div className="relative z-10 container-wide text-center text-[var(--color-cream)] py-32">
          <div
            className={`transition-all duration-1000 delay-300 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <p className="text-label text-[var(--color-terracotta-light)] mb-8">
              Slow-baked in New Zealand
            </p>
          </div>

          <h1
            className={`text-display max-w-5xl mx-auto mb-8 transition-all duration-1000 delay-500 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Food worth
            <br />
            <span className="italic font-normal text-[var(--color-terracotta-light)]">
              sharing a table
            </span>{" "}
            for.
          </h1>

          <p
            className={`text-body-lg max-w-xl mx-auto text-[var(--color-warm-gray)] mb-12 transition-all duration-1000 delay-700 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            Ethically sourced, slow-baked at 90°C for 18 hours. Real ingredients
            for dogs who deserve nothing less.
          </p>

          <div
            className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 delay-900 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <a
              href="/foods"
              className="btn-primary bg-[var(--color-cream)] text-[var(--color-ink)] hover:bg-[var(--color-terracotta)] hover:text-white"
            >
              Explore Our Foods
            </a>
            <a
              href="https://shop.kindred.my"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shop"
            >
              Shop Now
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-[1200ms] ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="flex flex-col items-center gap-2 text-[var(--color-warm-gray)]">
            <span className="text-[var(--text-caption)] tracking-[0.15em] uppercase">
              Scroll
            </span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </div>
        </div>
      </section>

      {/* Trust Ticker */}
      <div className="bg-[var(--color-ink)] border-t border-[var(--color-charcoal)] overflow-hidden">
        <div className="flex items-center justify-center gap-8 sm:gap-16 py-4 sm:py-5 px-6 flex-wrap">
          {[
            "Ethically Sourced",
            "Slow-Baked 18hrs",
            "Free-Range Proteins",
            "No Artificial Anything",
            "New Zealand Made",
            "Vet Approved",
          ].map((item, i) => (
            <span
              key={i}
              className="text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[var(--color-stone)] whitespace-nowrap flex items-center gap-3"
            >
              {i > 0 && (
                <span className="w-1 h-1 rounded-full bg-[var(--color-terracotta)] opacity-60" />
              )}
              {item}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
