/**
 * ============================================================
 * FUZZYCORNER — CENTRAL BUSINESS CONFIGURATION
 * ============================================================
 * Every business detail used across the site lives here.
 * Update values in this ONE file — nothing else needs to change.
 * ============================================================
 */

export const businessConfig = {
  name: "FuzzyCorner",
  tagline: "Beautiful bouquets, made for beautiful moments.",

  location: "Bangalore, Karnataka",
  serviceArea: "Karnataka",
  deliveryNote:
    "Delivery charges depend on your location and will be confirmed by FuzzyCorner on WhatsApp.",

  // WhatsApp number in international format, no spaces, no "+" — used for wa.me links.
  whatsappNumber: "918904695764",
  // Display-friendly version
  whatsappDisplay: "89046 95764",

  // Phone number used for tel: links
  phoneNumber: "+918904695764",
  phoneDisplay: "89046 95764",

  instagramHandle: "@fuzzycorner_official",
  // TODO: paste your real Instagram profile URL here
  instagramUrl: "https://instagram.com/fuzzycorner_official",

  // TODO: replace with your real UPI ID, e.g. "fuzzycorner@okhdfcbank"
  upiId: "YOUR_UPI_ID_HERE",

  // Used to build a UPI deep link (upi://pay?...). Works once upiId is set.
  upiPayeeName: "FuzzyCorner",
} as const;

export type BusinessConfig = typeof businessConfig;
