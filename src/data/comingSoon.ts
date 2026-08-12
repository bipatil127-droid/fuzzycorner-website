import type { Product } from "./types";

/**
 * These categories don't have finalized products/prices yet, so each
 * array is intentionally empty — the UI shows a "Coming Soon" state
 * whenever a category array is empty.
 *
 * To launch a category: add Product objects here in the exact same
 * shape used in `bouquets.ts`. No component code needs to change.
 */

export const chocolateBouquets: Product[] = [];

export const giftHampers: Product[] = [];

export const artificialFlowerBouquets: Product[] = [];
