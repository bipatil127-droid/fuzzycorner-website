import type { CategoryMeta } from "./types";

export const categories: CategoryMeta[] = [
  {
    id: "flower-bouquet",
    emoji: "🌹",
    name: "Flower Bouquets",
    shortName: "Bouquets",
    description:
      "Fresh, hand-tied bouquets arranged for birthdays, anniversaries and everyday moments.",
    live: true,
  },
  {
    id: "chocolate-bouquet",
    emoji: "🍫",
    name: "Chocolate Bouquets",
    shortName: "Chocolate",
    description: "Chocolate arrangements, styled like a bouquet.",
    live: false,
  },
  {
    id: "gift-hamper",
    emoji: "🎁",
    name: "Gift Hampers",
    shortName: "Hampers",
    description: "Curated hampers for every occasion.",
    live: false,
  },
  {
    id: "artificial-flower-bouquet",
    emoji: "🌸",
    name: "Artificial Flower Bouquets",
    shortName: "Artificial",
    description: "Long-lasting artificial arrangements.",
    live: false,
  },
];

export const getCategory = (id: string) =>
  categories.find((c) => c.id === id);
