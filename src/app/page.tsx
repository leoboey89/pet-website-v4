import { Hero } from "@/components/sections/hero";
import { CategoryNav } from "@/components/sections/category-nav";
import { FeaturedProducts } from "@/components/sections/featured-products";
import { StandardsBand } from "@/components/sections/standards-band";
import { JournalPreview } from "@/components/sections/journal-preview";
import { StockistTeaser } from "@/components/sections/stockist-teaser";

export default function HomePage() {
  return (
    <div className="page-enter">
      <Hero />
      <CategoryNav />
      <FeaturedProducts />
      <StandardsBand />
      <JournalPreview />
      <StockistTeaser />
    </div>
  );
}
