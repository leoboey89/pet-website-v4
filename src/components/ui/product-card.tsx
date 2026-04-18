import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const badgeClass =
    product.badges[0] === "Best Seller"
      ? "badge-bestseller"
      : product.badges[0] === "New"
        ? "badge-new"
        : "badge-pick";

  return (
    <Link
      href={`/foods/${product.handle}`}
      className={cn(
        "group block bg-white rounded-[var(--radius-xl)] overflow-hidden card-hover border border-[var(--color-sand)]/40"
      )}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-cream-dark)]">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-105"
        />
        {product.badges.length > 0 && (
          <div className="absolute top-4 left-4">
            <span className={cn("badge", badgeClass)}>
              {product.badges[0]}
            </span>
          </div>
        )}
        {/* Subtle gradient overlay at bottom for text readability */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/10 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-5 lg:p-6">
        <div className="flex items-start justify-between gap-3 mb-1.5">
          <h3 className="font-[family-name:var(--font-display)] text-lg lg:text-xl font-medium text-[var(--color-ink)] leading-tight">
            {product.name}
          </h3>
          <div className="w-7 h-7 rounded-full bg-[var(--color-cream)] flex items-center justify-center group-hover:bg-[var(--color-terracotta)] transition-colors duration-300 mt-0.5 shrink-0">
            <ArrowRight className="w-3.5 h-3.5 text-[var(--color-stone)] group-hover:text-white group-hover:translate-x-0.5 transition-all duration-300" />
          </div>
        </div>
        <p className="text-[13px] text-[var(--color-stone)] mb-4 line-clamp-2 leading-relaxed">
          {product.shortDescription}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {product.keyFacts.slice(0, 2).map((fact) => (
            <span
              key={fact.label}
              className="text-[11px] font-medium px-2.5 py-1 bg-[var(--color-cream)] rounded-full text-[var(--color-earth)] tracking-wide"
            >
              {fact.value}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
