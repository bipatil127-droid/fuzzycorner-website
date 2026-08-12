import { bouquets } from "../data/bouquets";
import type { Product } from "../data/types";
import ProductCard from "./ProductCard";

interface Props {
  onViewOptions: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export default function FeaturedBouquets({ onViewOptions, onQuickAdd }: Props) {
  const featured = bouquets.filter((b) => b.featured);

  return (
    <section id="bouquets" className="container-fc py-16 sm:py-24">
      <div className="mx-auto max-w-xl text-center">
        <span className="eyebrow justify-center">Signature Bouquets</span>
        <h2 className="mt-3 text-balance text-[32px] sm:text-[38px]">
          Our most-loved arrangements
        </h2>
        <p className="mt-3 text-[15.5px] leading-relaxed text-cocoa-soft">
          Four bouquets, each hand-tied to order. Choose a size below, or
          customize it further before it ships.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((product, i) => (
          <div key={product.id} className="animate-fadeUp" style={{ animationDelay: `${i * 90}ms` }}>
            <ProductCard product={product} onViewOptions={onViewOptions} onQuickAdd={onQuickAdd} />
          </div>
        ))}
      </div>
    </section>
  );
}
