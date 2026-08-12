import { useEffect, useState } from "react";
import type { CartItem, Product } from "../data/types";
import { formatINR } from "../utils/currency";
import Modal from "./Modal";

interface Props {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (item: CartItem) => void;
  initialVariantId?: string;
}

const WRAPPING_OPTIONS = ["Classic Paper Wrap", "Satin Ribbon Finish", "Kraft & Twine"];
const CHOCOLATE_OPTIONS = ["None", "Add 3 mini chocolates", "Add 5 mini chocolates"];

export default function ProductCustomizeModal({
  product,
  isOpen,
  onClose,
  onAddToCart,
  initialVariantId,
}: Props) {
  const [variantId, setVariantId] = useState<string>("");
  const [wrapping, setWrapping] = useState(WRAPPING_OPTIONS[0]);
  const [chocolates, setChocolates] = useState(CHOCOLATE_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [refPhoto, setRefPhoto] = useState<File | null>(null);

  useEffect(() => {
    if (product) {
      setVariantId(
        initialVariantId ??
          product.variants.find((v) => v.available !== false)?.id ??
          product.variants[0].id
      );
      setWrapping(WRAPPING_OPTIONS[0]);
      setChocolates(CHOCOLATE_OPTIONS[0]);
      setMessage("");
      setRefPhoto(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product, initialVariantId]);

  if (!product) return null;

  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
  const c = product.customization ?? {};

  const handleSubmit = () => {
    const item: CartItem = {
      productId: product.id,
      productName: product.name,
      variantId: variant.id,
      variantLabel: variant.label,
      price: variant.price,
      image: product.image,
      customization: {
        chocolates: c.chocolates ? chocolates : undefined,
        wrappingStyle: c.wrappingStyle ? wrapping : undefined,
        personalizedMessage: c.personalizedMessage && message ? message : undefined,
        referencePhotoName: c.referencePhoto && refPhoto ? refPhoto.name : undefined,
      },
    };
    onAddToCart(item);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={product.name} maxWidthClass="max-w-xl">
      <div className="flex gap-4">
        <img
          src={product.image}
          alt={product.imageAlt}
          className="h-24 w-24 flex-shrink-0 rounded-xl2 object-cover ring-1 ring-cocoa/10"
        />
        <p className="text-[14.5px] leading-relaxed text-cocoa-soft">
          {product.description}
        </p>
      </div>

      <fieldset className="mt-6">
        <legend className="field-label">Choose a size</legend>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {product.variants.map((v) => {
            const disabled = v.available === false;
            const active = v.id === variantId;
            return (
              <button
                key={v.id}
                type="button"
                disabled={disabled}
                onClick={() => setVariantId(v.id)}
                className={`rounded-xl2 border px-3 py-2.5 text-left transition-colors ${
                  active
                    ? "border-wine bg-wine-50 ring-1 ring-wine"
                    : "border-cocoa/15 hover:border-cocoa/30"
                } ${disabled ? "opacity-40 pointer-events-none" : ""}`}
              >
                <span className="block text-[13px] font-semibold text-cocoa">
                  {v.label}
                </span>
                <span className="block font-mono text-[13px] text-wine">
                  {formatINR(v.price)}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {c.wrappingStyle && (
        <fieldset className="mt-5">
          <legend className="field-label">Wrapping style</legend>
          <select
            className="field-input"
            value={wrapping}
            onChange={(e) => setWrapping(e.target.value)}
          >
            {WRAPPING_OPTIONS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </fieldset>
      )}

      {c.chocolates && (
        <fieldset className="mt-5">
          <legend className="field-label">Add chocolates</legend>
          <select
            className="field-input"
            value={chocolates}
            onChange={(e) => setChocolates(e.target.value)}
          >
            {CHOCOLATE_OPTIONS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </fieldset>
      )}

      {c.personalizedMessage && (
        <fieldset className="mt-5">
          <label htmlFor="pmsg" className="field-label">
            Personalized message (optional)
          </label>
          <textarea
            id="pmsg"
            className="field-input min-h-[80px] resize-y"
            maxLength={200}
            placeholder="e.g. Happy Anniversary, Meera!"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </fieldset>
      )}

      {c.referencePhoto && (
        <fieldset className="mt-5">
          <label htmlFor="refphoto" className="field-label">
            Reference photo (optional)
          </label>
          <input
            id="refphoto"
            type="file"
            accept="image/*"
            onChange={(e) => setRefPhoto(e.target.files?.[0] ?? null)}
            className="block w-full text-[13.5px] text-cocoa-soft file:mr-3 file:rounded-full file:border-0 file:bg-cocoa/5 file:px-4 file:py-2 file:text-[13px] file:font-semibold file:text-cocoa hover:file:bg-cocoa/10"
          />
          <p className="mt-1.5 text-[12px] text-cocoa-faint">
            Kept only in this browser session — please also send it directly
            in the WhatsApp chat so our team receives it.
          </p>
        </fieldset>
      )}

      <div className="mt-6 flex items-center justify-between rounded-xl2 bg-sand-light px-4 py-3.5">
        <span className="text-[13.5px] font-semibold text-cocoa-light">Total</span>
        <span className="font-display text-[22px] text-wine">
          {formatINR(variant.price)}
        </span>
      </div>

      <button type="button" onClick={handleSubmit} className="btn-primary mt-5 w-full">
        Add to Cart
      </button>
    </Modal>
  );
}
