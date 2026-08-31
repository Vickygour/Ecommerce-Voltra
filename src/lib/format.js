/**
 * Formats a number as Indian Rupees, e.g. 12999 -> "₹12,999"
 */
export function formatINR(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}
