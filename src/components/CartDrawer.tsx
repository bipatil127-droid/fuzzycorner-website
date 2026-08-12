import { useEffect } from "react";
import { useCart } from "../hooks/useCart";
import { formatINR } from "../utils/currency";

interface Props {
  onCheckout: () => void;
}

export default function CartDrawer({ onCheckout }: Props) {
  const { item, removeItem, isCartOpen, closeCart } = useCart();

  useEffect(() => {
    if (!isCartOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeCart();
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const customEntries = item
    ? Object.entries(item.customization).filter(([, v]) => !!v)
    : [];

  return (
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-labelledby="cart-title">
      <button
        aria-label="Close cart"
        onClick={closeCart}
        className="absolute inset-0 bg-cocoa/40 backdrop-blur-[2px] animate-fadeIn"
      />
      <div className="absolute right-0 top-0 flex h-full w-full max-w-sm flex-col bg-ivory-soft shadow-lift animate-fadeUp sm:max-w-md">
        <div className="flex items-center justify-between border-b border-cocoa/10 px-5 py-4">
          <h2 id="cart-title" className="font-display text-[19px] text-cocoa">
            Your Cart
          </h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="flex h-9 w-9 items-center justify-center rounded-full text-cocoa-soft transition-colors hover:bg-cocoa/5"
          >
            <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M1 1L17 17M17 1L1 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {!item ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <span className="text-[40px]">🌸</span>
              <p className="mt-3 font-display text-[17px] text-cocoa">
                Your cart is empty
              </p>
              <p className="mt-1 max-w-[220px] text-[13.5px] text-cocoa-soft">
                Browse our bouquets and add one to get started.
              </p>
              <button type="button" onClick={closeCart} className="btn-secondary mt-5 !px-5 !py-2.5 text-[13.5px]">
                Browse Bouquets
              </button>
            </div>
          ) : (
            <div className="rounded-card bg-sand-light p-4">
              <div className="flex gap-3.5">
                <img src={item.image} alt="" className="h-20 w-20 flex-shrink-0 rounded-xl2 object-cover" />
                <div className="flex-1">
                  <h3 className="font-display text-[17px] text-cocoa">{item.productName}</h3>
                  <p className="text-[13px] text-cocoa-soft">{item.variantLabel}</p>
                  <p className="mt-1 font-mono text-[15px] text-wine">{formatINR(item.price)}</p>
                </div>
              </div>

              {customEntries.length > 0 && (
                <dl className="mt-3.5 space-y-1 border-t border-cocoa/10 pt-3.5">
                  {customEntries.map(([key, value]) => (
                    <div key={key} className="flex justify-between gap-3 text-[12.5px]">
                      <dt className="capitalize text-cocoa-faint">
                        {key.replace(/([A-Z])/g, " $1")}
                      </dt>
                      <dd className="max-w-[60%] truncate text-right text-cocoa-soft">{value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              <button
                type="button"
                onClick={removeItem}
                className="mt-4 text-[12.5px] font-semibold text-wine underline-offset-2 hover:underline"
              >
                Remove item
              </button>
            </div>
          )}

          {item && (
            <p className="mt-4 text-center text-[12px] text-cocoa-faint">
              FuzzyCorner orders include one product per order. Browse other
              bouquets any time to replace this one.
            </p>
          )}
        </div>

        {item && (
          <div className="border-t border-cocoa/10 px-5 py-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-[14px] font-semibold text-cocoa-light">Total</span>
              <span className="font-display text-[22px] text-wine">{formatINR(item.price)}</span>
            </div>
            <button type="button" onClick={onCheckout} className="btn-primary w-full">
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
