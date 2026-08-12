import { businessConfig } from "../config/business";
import type { CartItem, CustomerDetails, CustomBouquetRequest } from "../data/types";
import { formatINR } from "./currency";

/** Builds a wa.me link that opens a chat with a pre-filled message. */
export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${businessConfig.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

function customizationLines(c: CartItem["customization"]): string {
  const lines: string[] = [];
  if (c.flowerType) lines.push(`Flower type: ${c.flowerType}`);
  if (c.flowerColor) lines.push(`Flower color: ${c.flowerColor}`);
  if (c.bouquetSize) lines.push(`Bouquet size: ${c.bouquetSize}`);
  if (c.chocolates) lines.push(`Chocolates: ${c.chocolates}`);
  if (c.wrappingStyle) lines.push(`Wrapping: ${c.wrappingStyle}`);
  if (c.personalizedMessage) lines.push(`Personalized message: "${c.personalizedMessage}"`);
  if (c.referencePhotoName) lines.push(`Reference image: ${c.referencePhotoName} (attach in WhatsApp chat)`);
  if (c.customRequestNotes) lines.push(`Custom request notes: ${c.customRequestNotes}`);
  return lines.length ? lines.join("\n") : "None";
}

/** Builds the full order message sent to FuzzyCorner over WhatsApp. */
export function buildOrderMessage(
  orderId: string,
  item: CartItem,
  customer: CustomerDetails
): string {
  return `Hello FuzzyCorner! 🌸

I would like to place an order.

Order ID: ${orderId}

Product:
${item.productName}

Variant:
${item.variantLabel}

Price:
${formatINR(item.price)}

Customization:
${customizationLines(item.customization)}

Customer details:
Name: ${customer.fullName}
Phone: ${customer.phone}
Delivery address: ${customer.deliveryAddress}
Pincode: ${customer.pincode}
Preferred date: ${customer.deliveryDate}
Preferred time: ${customer.deliveryTime}
Additional instructions: ${customer.additionalInstructions || "None"}

Payment:
UPI

Delivery:
${businessConfig.deliveryNote}

Thank you!`;
}

/** Builds the WhatsApp message for a custom bouquet enquiry (no fixed price). */
export function buildCustomBouquetMessage(req: CustomBouquetRequest): string {
  return `Hello FuzzyCorner! 🌷

I'd like to enquire about a custom bouquet.

Name: ${req.fullName}
Phone: ${req.phone}

Flower type: ${req.flowerType || "Not specified"}
Flower color: ${req.flowerColor || "Not specified"}
Bouquet size: ${req.bouquetSize || "Not specified"}
Chocolates / add-ons: ${req.addOns || "None"}
Wrapping style: ${req.wrappingStyle || "Not specified"}
Personalized message: ${req.personalizedMessage ? `"${req.personalizedMessage}"` : "None"}
Reference image: ${req.referencePhotoName || "None (will share in chat)"}
Additional instructions: ${req.additionalInstructions || "None"}

I understand the price will be confirmed based on my requirements.`;
}

export function buildGeneralEnquiryMessage(): string {
  return "Hello FuzzyCorner! 🌸 I'd like to know more about your bouquets.";
}
