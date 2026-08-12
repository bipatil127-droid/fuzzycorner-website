/**
 * Generates a simple, professional-looking reference number, e.g. "FC-2026-4831".
 * This is a client-side reference for the customer & WhatsApp message only —
 * it is not a database-backed order number (there is no backend yet).
 */
export function generateOrderId(): string {
  const year = new Date().getFullYear();
  const random = Math.floor(1000 + Math.random() * 9000); // 4-digit
  return `FC-${year}-${random}`;
}
