"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface ImageGalleryProps {
  images: string[];
  alt: string;
}

export function ImageGallery({ images, alt }: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="flex flex-col gap-4">
      {/* Main image */}
      <div className="image-reveal relative aspect-[4/5] rounded-[var(--radius-xl)] overflow-hidden bg-[var(--color-cream-dark)]">
        <img
          src={images[activeIndex]}
          alt={alt}
          className="w-full h-full object-cover transition-all duration-700 ease-[var(--ease-out-expo)]"
        />
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-3">
          {images.map((src, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={cn(
                "relative w-20 h-20 rounded-[var(--radius-md)] overflow-hidden bg-[var(--color-cream-dark)] transition-all duration-300",
                "ring-2 ring-offset-2 ring-offset-[var(--color-cream)]",
                i === activeIndex
                  ? "ring-[var(--color-terracotta)] opacity-100"
                  : "ring-transparent opacity-60 hover:opacity-90"
              )}
            >
              <img
                src={src}
                alt={`${alt} - view ${i + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
