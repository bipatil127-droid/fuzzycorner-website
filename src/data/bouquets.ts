import type { Product } from "./types";

/**
 * ============================================================
 * SOURCE OF TRUTH: FuzzyCorner "bouquet price list" (Instagram card)
 * ============================================================
 * Every product name, variant and price below is copied exactly
 * from the uploaded price-list image. Nothing here is invented,
 * rounded, or recalculated.
 *
 * Note: the price list itself spells the fourth line "Tulip
 * boutique" (not "bouquet") — reproduced as printed. If that was
 * a typo on the original card, just update `name` below.
 *
 * To add a new flower/variant later:
 *   1. Copy a variant object inside the right product's `variants` array.
 *   2. Update `label` and `price`.
 *   3. Set `available: false` on any variant that's temporarily out of stock.
 * To add a brand-new flower category, copy a whole Product object below.
 * ============================================================
 */

const customization = {
  flowerType: false, // fixed per product — this IS the flower type
  flowerColor: false,
  bouquetSize: false, // size is chosen via variant, not a separate control
  chocolates: true,
  wrappingStyle: true,
  personalizedMessage: true,
  referencePhoto: true,
};

export const bouquets: Product[] = [
  {
    id: "rose-bouquet",
    category: "flower-bouquet",
    name: "Rose Bouquet",
    description:
      "Classic roses arranged beautifully for meaningful moments.",
    image: "/images/rose-bouquet.svg",
    imageAlt: "Red rose bouquet wrapped in dark paper with a satin ribbon",
    available: true,
    featured: true,
    customization,
    variants: [
      { id: "rose-1", label: "1 Rose Bouquet", price: 150, available: true },
      { id: "rose-3", label: "3 Rose Bouquet", price: 300, available: true },
      { id: "rose-5", label: "5 Rose Bouquet", price: 520, available: true },
      { id: "rose-7", label: "7 Rose Bouquet", price: 830, available: true },
    ],
  },
  {
    id: "sunflower-bouquet",
    category: "flower-bouquet",
    name: "Sunflower Bouquet",
    description:
      "Bright, cheerful sunflowers hand-tied for an instant smile.",
    image: "/images/sunflower-bouquet.svg",
    imageAlt: "Sunflower bouquet wrapped in kraft paper",
    available: true,
    featured: true,
    customization,
    variants: [
      { id: "sunflower-1", label: "1 Sunflower Bouquet", price: 150, available: true },
      { id: "sunflower-2", label: "2 Sunflower Bouquet", price: 300, available: true },
      { id: "sunflower-3", label: "3 Sunflower Bouquet", price: 500, available: true },
      { id: "sunflower-4", label: "4 Sunflower Bouquet", price: 650, available: true },
      { id: "sunflower-5", label: "5 Sunflower Bouquet", price: 800, available: true },
    ],
  },
  {
    id: "lily-bouquet",
    category: "flower-bouquet",
    name: "Lily Bouquet",
    description:
      "Elegant lilies with a soft, fragrant presence — quietly premium.",
    image: "/images/lily-bouquet.svg",
    imageAlt: "Pink lily bouquet wrapped in paper",
    available: true,
    featured: true,
    customization,
    variants: [
      { id: "lily-1", label: "1 Lily Bouquet", price: 150, available: true },
      { id: "lily-2", label: "2 Lily Bouquet", price: 270, available: true },
      { id: "lily-3", label: "3 Lily Bouquet", price: 400, available: true },
      { id: "lily-5", label: "5 Lily Bouquet", price: 550, available: true },
    ],
  },
  {
    id: "tulip-boutique",
    category: "flower-bouquet",
    name: "Tulip Boutique",
    description:
      "Delicate tulips in a soft, romantic wrap — a gentle everyday luxury.",
    image: "/images/tulip-bouquet.svg",
    imageAlt: "Pink tulip bouquet wrapped in speckled paper",
    available: true,
    featured: true,
    customization,
    variants: [
      { id: "tulip-1", label: "1 Tulip Boutique", price: 150, available: true },
      { id: "tulip-3", label: "3 Tulip Boutique", price: 300, available: true },
      { id: "tulip-5", label: "5 Tulip Boutique", price: 520, available: true },
      { id: "tulip-7", label: "7 Tulip Boutique", price: 830, available: true },
    ],
  },
];

export const getBouquet = (id: string) => bouquets.find((b) => b.id === id);

export const getBouquetVariant = (productId: string, variantId: string) => {
  const product = getBouquet(productId);
  return product?.variants.find((v) => v.id === variantId);
};
