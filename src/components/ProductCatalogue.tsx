import { bouquets } from "../data/bouquets";
import type { Product } from "../data/types";
import { formatINR } from "../utils/currency";

interface Props {
  onSelectVariant: (product: Product, variantId: string) => void;
}

export default function ProductCatalogue({ onSelectVariant }: Props) {
  return (
    <section className="bg-sand/50 py-16 sm:py-24">
      <div className="container-fc">
        <div className="mx-auto max-w-xl text-center">
          <span className="eyebrow justify-center">The Full Price List</span>
          <h2 className="mt-3 text-balance text-[32px] sm:text-[38px]">
            bouquet <span className="italic">price list</span>
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-cocoa-soft">
            Every size, exactly as priced — tap any option to customize and
            add it to your cart.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-card bg-ivory-soft shadow-soft ring-1 ring-cocoa/[0.06]">
          {bouquets.map((product, idx) => (
            <div
              key={product.id}
              className={`grid grid-cols-1 gap-6 p-6 sm:grid-cols-[120px_1fr] sm:p-8 ${
                idx !== 0 ? "border-t border-gilt/20" : ""
              }`}
            >
              <img
                src={product.image}
                alt={product.imageAlt}
                loading="lazy"
                className="h-28 w-28 rounded-xl2 object-cover ring-1 ring-cocoa/10 sm:h-full sm:w-[120px]"
              />
              <div>
                <h3 className="font-display text-[24px] text-cocoa">
                  {product.name}
                </h3>
                <ul className="mt-3 divide-y divide-cocoa/[0.06]">
                  {product.variants.map((v) => (
                    <li key={v.id}>
                      <button
                        type="button"
                        onClick={() => onSelectVariant(product, v.id)}
                        disabled={v.available === false}
                        className="group flex w-full items-center justify-between gap-4 py-2.5 text-left transition-colors disabled:opacity-40"
                      >
                        <span className="text-[14.5px] text-cocoa-light group-hover:text-wine">
                          {v.label}
                          {v.available === false && (
                            <span className="ml-2 font-mono text-[11px] uppercase text-cocoa-faint">
                              Sold out
                            </span>
                          )}
                        </span>
                        <span className="flex items-center gap-2 whitespace-nowrap font-mono text-[14.5px] text-wine">
                          {formatINR(v.price)}
                          <svg
                            className="opacity-0 transition-opacity group-hover:opacity-100"
                            width="13"
                            height="13"
                            viewBox="0 0 13 13"
                            fill="none"
                            aria-hidden="true"
                          >
                            <path d="M2 6.5h9M7 2.5l4 4-4 4" stroke="#7A2331" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-6 max-w-xl text-center text-[13px] text-cocoa-faint">
          Prices shown are for the bouquet only. Delivery charges depend on
          your location and are confirmed separately on WhatsApp.
        </p>
      </div>
    </section>
  );
}
