/**
 * Shared product & customization types.
 * Keeping data structures separate from UI components means new
 * categories, products, and variants can be added without touching
 * any component code.
 */

export type CategoryId =
  | "flower-bouquet"
  | "chocolate-bouquet"
  | "gift-hamper"
  | "artificial-flower-bouquet";

/** Which customization controls are available for a given product. */
export interface CustomizationOptions {
  flowerType?: boolean;
  flowerColor?: boolean;
  bouquetSize?: boolean;
  chocolates?: boolean;
  wrappingStyle?: boolean;
  personalizedMessage?: boolean;
  referencePhoto?: boolean;
}

export interface ProductVariant {
  id: string;
  /** e.g. "1 Rose", "3 Roses" — label shown to the customer */
  label: string;
  /** Price in INR, exactly as published — never derived/calculated */
  price: number;
  available?: boolean;
}

export interface Product {
  id: string;
  category: CategoryId;
  name: string;
  /** Short, honest, non-exaggerated description */
  description: string;
  /** Path under /public, or an external URL — swap freely later */
  image: string;
  imageAlt: string;
  variants: ProductVariant[];
  available: boolean;
  customization?: CustomizationOptions;
  featured?: boolean;
}

/** Customer's chosen customization values for a cart item */
export interface CustomizationSelection {
  flowerType?: string;
  flowerColor?: string;
  bouquetSize?: string;
  chocolates?: string;
  wrappingStyle?: string;
  personalizedMessage?: string;
  referencePhotoName?: string;
  customRequestNotes?: string;
}

/** The single item currently in the cart — only one product per order */
export interface CartItem {
  productId: string;
  productName: string;
  variantId: string;
  variantLabel: string;
  price: number;
  image: string;
  customization: CustomizationSelection;
}

export interface CustomerDetails {
  fullName: string;
  phone: string;
  deliveryAddress: string;
  pincode: string;
  deliveryDate: string;
  deliveryTime: string;
  additionalInstructions?: string;
}

export interface CustomBouquetRequest {
  flowerType?: string;
  flowerColor?: string;
  bouquetSize?: string;
  addOns?: string;
  wrappingStyle?: string;
  personalizedMessage?: string;
  referencePhotoName?: string;
  additionalInstructions?: string;
  fullName: string;
  phone: string;
}

export interface CategoryMeta {
  id: CategoryId;
  emoji: string;
  name: string;
  shortName: string;
  description: string;
  /** false = "Coming Soon" placeholder category with no live products yet */
  live: boolean;
}
