import { businessConfig } from "../config/business";
import type { CartItem, CustomerDetails } from "../data/types";
import { formatINR } from "../utils/currency";
import { buildOrderMessage, buildWhatsAppLink } from "../utils/whatsapp";
import Modal from "./Modal";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  orderId: string | null;
  item: CartItem | null;
  customer: CustomerDetails | null;
}

export default function OrderConfirmation({ isOpen, onClose, orderId, item, customer }: Props) {
  if (!orderId || !item || !customer) return null;

  const resend = () => {
    window.open(buildWhatsAppLink(buildOrderMessage(orderId, item, customer)), "_blank", "noopener,noreferrer");
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Order Received!" maxWidthClass="max-w-md">
      <div className="text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-wine-50 text-[26px]">
          🌷
        </span>
        <p className="mt-4 text-[15px] leading-relaxed text-cocoa-soft">
          Thank you for choosing {businessConfig.name}. We've opened
          WhatsApp with your order details — please hit send there to
          reach our team.
        </p>
      </div>

      <dl className="mt-6 space-y-2.5 rounded-xl2 bg-sand-light p-4 text-[13.5px]">
        <div className="flex justify-between">
          <dt className="text-cocoa-faint">Order ID</dt>
          <dd className="font-mono font-semibold text-cocoa">{orderId}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-cocoa-faint">Product</dt>
          <dd className="text-right text-cocoa">{item.productName} · {item.variantLabel}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-cocoa-faint">Amount</dt>
          <dd className="font-mono text-wine">{formatINR(item.price)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-cocoa-faint">Name</dt>
          <dd className="text-cocoa">{customer.fullName}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-cocoa-faint">Delivery date</dt>
          <dd className="text-cocoa">{customer.deliveryDate}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-cocoa-faint">Payment</dt>
          <dd className="text-cocoa">UPI</dd>
        </div>
      </dl>

      <p className="mt-4 text-center text-[12.5px] text-cocoa-faint">
        {businessConfig.deliveryNote}
      </p>

      <button type="button" onClick={resend} className="btn-primary mt-6 w-full">
        Send Order Details on WhatsApp
      </button>
      <button type="button" onClick={onClose} className="btn-ghost mx-auto mt-4 block">
        Close
      </button>
    </Modal>
  );
}
