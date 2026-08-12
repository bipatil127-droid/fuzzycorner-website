import { useState, type FormEvent } from "react";
import { buildCustomBouquetMessage, buildWhatsAppLink } from "../utils/whatsapp";
import Modal from "./Modal";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

interface FormState {
  fullName: string;
  phone: string;
  flowerType: string;
  flowerColor: string;
  bouquetSize: string;
  addOns: string;
  wrappingStyle: string;
  personalizedMessage: string;
  additionalInstructions: string;
}

const initialState: FormState = {
  fullName: "",
  phone: "",
  flowerType: "",
  flowerColor: "",
  bouquetSize: "",
  addOns: "",
  wrappingStyle: "",
  personalizedMessage: "",
  additionalInstructions: "",
};

export default function CustomBouquetModal({ isOpen, onClose }: Props) {
  const [form, setForm] = useState<FormState>(initialState);
  const [refPhoto, setRefPhoto] = useState<File | null>(null);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const update = (key: keyof FormState) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const validate = (): boolean => {
    const errs: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) errs.fullName = "Please enter your name.";
    if (!/^[0-9+\s-]{10,}$/.test(form.phone.trim()))
      errs.phone = "Please enter a valid phone number.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const message = buildCustomBouquetMessage({
      ...form,
      referencePhotoName: refPhoto?.name,
    });
    window.open(buildWhatsAppLink(message), "_blank", "noopener,noreferrer");
    setForm(initialState);
    setRefPhoto(null);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create a Custom Bouquet" maxWidthClass="max-w-xl">
      <p className="text-[14px] leading-relaxed text-cocoa-soft">
        Tell us your idea and we'll get back to you on WhatsApp.{" "}
        <strong className="text-cocoa">Price will be confirmed based on your requirements.</strong>
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="cb-name" className="field-label">Full name *</label>
            <input
              id="cb-name"
              className="field-input"
              value={form.fullName}
              onChange={update("fullName")}
              aria-invalid={!!errors.fullName}
              aria-describedby={errors.fullName ? "cb-name-err" : undefined}
            />
            {errors.fullName && <p id="cb-name-err" className="field-error">{errors.fullName}</p>}
          </div>
          <div>
            <label htmlFor="cb-phone" className="field-label">Phone number *</label>
            <input
              id="cb-phone"
              className="field-input"
              value={form.phone}
              onChange={update("phone")}
              placeholder="10-digit mobile number"
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "cb-phone-err" : undefined}
            />
            {errors.phone && <p id="cb-phone-err" className="field-error">{errors.phone}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="cb-flower" className="field-label">Flower type</label>
            <input id="cb-flower" className="field-input" value={form.flowerType} onChange={update("flowerType")} placeholder="e.g. Roses, mixed" />
          </div>
          <div>
            <label htmlFor="cb-color" className="field-label">Flower color</label>
            <input id="cb-color" className="field-input" value={form.flowerColor} onChange={update("flowerColor")} placeholder="e.g. Pastel pink" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="cb-size" className="field-label">Bouquet size</label>
            <input id="cb-size" className="field-input" value={form.bouquetSize} onChange={update("bouquetSize")} placeholder="e.g. Medium, 7-8 stems" />
          </div>
          <div>
            <label htmlFor="cb-addons" className="field-label">Chocolates / add-ons</label>
            <input id="cb-addons" className="field-input" value={form.addOns} onChange={update("addOns")} placeholder="Optional" />
          </div>
        </div>

        <div>
          <label htmlFor="cb-wrap" className="field-label">Wrapping style / color</label>
          <input id="cb-wrap" className="field-input" value={form.wrappingStyle} onChange={update("wrappingStyle")} placeholder="Optional" />
        </div>

        <div>
          <label htmlFor="cb-msg" className="field-label">Personalized message</label>
          <textarea id="cb-msg" className="field-input min-h-[70px] resize-y" value={form.personalizedMessage} onChange={update("personalizedMessage")} />
        </div>

        <div>
          <label htmlFor="cb-photo" className="field-label">Reference photo</label>
          <input
            id="cb-photo"
            type="file"
            accept="image/*"
            onChange={(e) => setRefPhoto(e.target.files?.[0] ?? null)}
            className="block w-full text-[13.5px] text-cocoa-soft file:mr-3 file:rounded-full file:border-0 file:bg-cocoa/5 file:px-4 file:py-2 file:text-[13px] file:font-semibold file:text-cocoa hover:file:bg-cocoa/10"
          />
          <p className="mt-1.5 text-[12px] text-cocoa-faint">
            Please also attach it directly in the WhatsApp chat that opens.
          </p>
        </div>

        <div>
          <label htmlFor="cb-notes" className="field-label">Additional instructions</label>
          <textarea id="cb-notes" className="field-input min-h-[70px] resize-y" value={form.additionalInstructions} onChange={update("additionalInstructions")} />
        </div>

        <button type="submit" className="btn-primary w-full">
          Send Request on WhatsApp
        </button>
      </form>
    </Modal>
  );
}
