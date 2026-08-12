/** Formats a number as Indian Rupees, e.g. 830 -> "₹830" */
export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}
