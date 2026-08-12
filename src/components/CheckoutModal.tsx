import { useState, type FormEvent } from "react";
import { businessConfig } from "../config/business";
import type { CustomerDetails } from "../data/types";
import { useCart } from "../hooks/useCart";
import { formatINR } from "../utils/currency";
import { generateOrderId } from "../utils/orderId";
import { buildUpiLink, buildUpiQrImageUrl, isUpiConfigured } from "../utils/upi";
import { buildOrderMessage, buildWhatsAppLink } from "../utils/whatsapp";
import Modal from "./Modal";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onOrderPlaced: (orderId: string, customer: CustomerDetails) => void;
}

const initialDetails: CustomerDetails = {
  fullName: "",
  phone: "",
  deliveryAddress: "",
  pincode: "",
  deliveryDate: "",
  deliveryTime: "",
  additionalInstructions: "",
};

export default function CheckoutModal({ isOpen, onClose, onOrderPlaced }: Props) {
  const { item } = useCart();
  const [step, setStep] = useState<"details" | "payment">("details");
  const [details, setDetails] = useState<CustomerDetails>(initialDetails);
  const [errors, setErrors] = useState<Partial<Record<keyof CustomerDetails, string>>>({});
  const [copied, setCopied] = useState(false);

  if (!item) return null;

  const update = (key: keyof CustomerDetails) => (e: { target: { value: string } }) =>
    setDetails((d) => ({ ...d, [key]: e.target.value }));

  const validate = (): boolean => {
    const errs: Partial<Record<keyof CustomerDetails, string>> = {};
    if (!details.fullName.trim()) errs.fullName = "Please enter your name.";
    if (!/^[0-9+\s-]{10,}$/.test(details.phone.trim())) errs.phone = "Please enter a valid phone number.";
    if (!details.deliveryAddress.trim()) errs.deliveryAddress = "Please enter a delivery address.";
    if (!/^[0-9]{6}$/.test(details.pincode.trim())) errs.pincode = "Please enter a valid 6-digit pincode.";
    if (!details.deliveryDate) errs.deliveryDate = "Please choose a delivery date.";
    if (!details.deliveryTime.trim()) errs.deliveryTime = "Please choose a preferred time.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleDetailsSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) setStep("payment");
  };

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(businessConfig.upiId);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handlePlaceOrder = () => {
    const orderId = generateOrderId();
    const message = buildOrderMessage(orderId, item, details);
    window.open(buildWhatsAppLink(message), "_blank", "noopener,noreferrer");
    onOrderPlaced(orderId, details);
    setStep("details");
    setDetails(initialDetails);
  };

  const upiReady = isUpiConfigured();

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={step === "details" ? "Delivery Details" : "Payment"}
      maxWidthClass="max-w-lg"
    >
      {step === "details" && (
        <form onSubmit={handleDetailsSubmit} className="space-y-4" noValidate>
          <div>
            <label htmlFor="co-name" className="field-label">Full name *</label>
            <input id="co-name" className="field-input" value={details.fullName} onChange={update("fullName")} aria-invalid={!!errors.fullName} />
            {errors.fullName && <p className="field-error">{errors.fullName}</p>}
          </div>

          <div>
            <label htmlFor="co-phone" className="field-label">Phone number *</label>
            <input id="co-phone" className="field-input" value={details.phone} onChange={update("phone")} placeholder="10-digit mobile number" aria-invalid={!!errors.phone} />
            {errors.phone && <p className="field-error">{errors.phone}</p>}
          </div>

          <div>
            <label htmlFor="co-address" className="field-label">Delivery address *</label>
            <textarea id="co-address" className="field-input min-h-[70px] resize-y" value={details.deliveryAddress} onChange={update("deliveryAddress")} aria-invalid={!!errors.deliveryAddress} />
            {errors.deliveryAddress && <p className="field-error">{errors.deliveryAddress}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="co-pincode" className="field-label">Pincode *</label>
              <input id="co-pincode" className="field-input" inputMode="numeric" value={details.pincode} onChange={update("pincode")} aria-invalid={!!errors.pincode} />
              {errors.pincode && <p className="field-error">{errors.pincode}</p>}
            </div>
            <div>
              <label htmlFor="co-date" className="field-label">Delivery date *</label>
              <input id="co-date" type="date" className="field-input" value={details.deliveryDate} onChange={update("deliveryDate")} aria-invalid={!!errors.deliveryDate} />
              {errors.deliveryDate && <p className="field-error">{errors.deliveryDate}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="co-time" className="field-label">Preferred delivery time *</label>
            <input id="co-time" className="field-input" placeholder="e.g. Evening, 5–7 PM" value={details.deliveryTime} onChange={update("deliveryTime")} aria-invalid={!!errors.deliveryTime} />
            {errors.deliveryTime && <p className="field-error">{errors.deliveryTime}</p>}
          </div>

          <div>
            <label htmlFor="co-notes" className="field-label">Additional instructions</label>
            <textarea id="co-notes" className="field-input min-h-[60px] resize-y" value={details.additionalInstructions} onChange={update("additionalInstructions")} />
          </div>

          <div className="rounded-xl2 bg-sand-light px-4 py-3 text-[12.5px] leading-relaxed text-cocoa-soft">
            {businessConfig.deliveryNote}
          </div>

          <button type="submit" className="btn-primary w-full">Continue to Payment</button>
        </form>
      )}

      {step === "payment" && (
        <div>
          <div className="flex items-center justify-between rounded-xl2 bg-sand-light px-4 py-3.5">
            <div>
              <p className="text-[13px] text-cocoa-soft">{item.productName} · {item.variantLabel}</p>
            </div>
            <span className="font-display text-[20px] text-wine">{formatINR(item.price)}</span>
          </div>

          <div className="mt-5 rounded-card border border-cocoa/10 p-5 text-center">
            {upiReady ? (
              <>
                <img
                  src={buildUpiQrImageUrl(item.price, `FuzzyCorner order`)}
                  alt="UPI QR code to pay FuzzyCorner"
                  className="mx-auto h-40 w-40 rounded-xl2 ring-1 ring-cocoa/10"
                />
                <p className="mt-3 font-mono text-[14px] text-cocoa">{businessConfig.upiId}</p>
                <div className="mt-3 flex justify-center gap-2.5">
                  <button type="button" onClick={handleCopyUpi} className="btn-secondary !px-4 !py-2 text-[13px]">
                    {copied ? "Copied!" : "Copy UPI ID"}
                  </button>
                  <a
                    href={buildUpiLink(item.price, "FuzzyCorner order")}
                    className="btn-primary !px-4 !py-2 text-[13px]"
                  >
                    Pay in UPI App
                  </a>
                </div>
              </>
            ) : (
              <>
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sand text-[22px]">
                  🔧
                </span>
                <p className="mt-3 text-[14px] font-semibold text-cocoa">
                  UPI payment isn't set up yet
                </p>
                <p className="mt-1 text-[12.5px] text-cocoa-soft">
                  Add a real UPI ID in <code className="rounded bg-cocoa/5 px-1">src/config/business.ts</code> to
                  enable QR codes and payment links here.
                </p>
              </>
            )}
          </div>

          <p className="mt-4 text-center text-[12px] leading-relaxed text-cocoa-faint">
            Payment is not verified automatically on this site. After paying,
            tap below to send your order and payment confirmation to
            FuzzyCorner on WhatsApp.
          </p>

          <div className="mt-5 flex gap-3">
            <button type="button" onClick={() => setStep("details")} className="btn-secondary flex-1">
              Back
            </button>
            <button type="button" onClick={handlePlaceOrder} className="btn-primary flex-1">
              I've Paid — Send Order
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}
