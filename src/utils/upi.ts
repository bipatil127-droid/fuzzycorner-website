import { businessConfig } from "../config/business";

export function isUpiConfigured(): boolean {
  return (
    businessConfig.upiId.trim() !== "" &&
    businessConfig.upiId !== "YOUR_UPI_ID_HERE"
  );
}

/**
 * Builds a standard UPI deep link. Works only once a real UPI ID is set in
 * src/config/business.ts. Opens the customer's UPI app directly on mobile.
 */
export function buildUpiLink(amount: number, note: string): string {
  const params = new URLSearchParams({
    pa: businessConfig.upiId,
    pn: businessConfig.upiPayeeName,
    am: String(amount),
    cu: "INR",
    tn: note,
  });
  return `upi://pay?${params.toString()}`;
}

/**
 * Renders a scannable QR code for the UPI link via a public QR image API.
 * This is a visual convenience only — no payment verification happens here.
 */
export function buildUpiQrImageUrl(amount: number, note: string): string {
  const upiLink = buildUpiLink(amount, note);
  const encoded = encodeURIComponent(upiLink);
  return `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=8&data=${encoded}`;
}
