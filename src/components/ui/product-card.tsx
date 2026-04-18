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
        "group block bg-white rounded-[var(--radius-xl)] overflow-hidden card-hover border border-[var(--color-sand)]/50"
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
      </div>

      {/* Content */}
      <div className="p-6 lg:p-7">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="text-h4 text-[var(--color-ink)]">{product.name}</h3>
          <ArrowRight className="w-4 h-4 text-[var(--color-warm-gray)] group-hover:text-[var(--color-terracotta)] group-hover:translate-x-1 transition-all duration-300 mt-1.5 shrink-0" />
        </div>
        <p className="text-[var(--text-small)] text-[var(--color-stone)] mb-4 line-clamp-2">
          {product.shortDescription}
        </p>
        <div className="flex flex-wrap gap-2">
          {product.keyFacts.slice(0, 2).map((fact) => (
            <span
              key={fact.label}
              className="text-[var(--text-caption)] px-2.5 py-1 bg-[var(--color-cream)] rounded-full text-[var(--color-earth)]"
            >
              {fact.value}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
