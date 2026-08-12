import type { Product } from "../data/types";
import { formatINR } from "../utils/currency";

interface ProductCardProps {
  product: Product;
  onViewOptions: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export default function ProductCard({
  product,
  onViewOptions,
  onQuickAdd,
}: ProductCardProps) {
  const startingPrice = Math.min(...product.variants.map((v) => v.price));

  return (
    <div className="group card-surface overflow-hidden transition-transform duration-500 hover:-translate-y-1.5">
      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        <img
          src={product.image}
          alt={product.imageAlt}
          loading="lazy"
          width={480}
          height={360}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
      </div>
      <div className="p-5 sm:p-6">
        <h3 className="font-display text-[22px] leading-tight text-cocoa">
          {product.name}
        </h3>
        <p className="mt-1.5 text-[14.5px] leading-relaxed text-cocoa-soft">
          {product.description}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <div>
            <span className="block font-mono text-[11px] uppercase tracking-wide text-cocoa-faint">
              Starting from
            </span>
            <span className="font-display text-[20px] text-wine">
              {formatINR(startingPrice)}
            </span>
          </div>
        </div>
        <div className="mt-5 flex gap-2.5">
          <button
            type="button"
            onClick={() => onViewOptions(product)}
            className="btn-secondary flex-1 !px-4 !py-2.5 text-[13.5px]"
          >
            View Options
          </button>
          <button
            type="button"
            onClick={() => onQuickAdd(product)}
            className="btn-primary flex-1 !px-4 !py-2.5 text-[13.5px]"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
