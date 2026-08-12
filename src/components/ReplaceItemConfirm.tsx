import Modal from "./Modal";

interface Props {
  isOpen: boolean;
  currentProductName?: string;
  newProductName?: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function ReplaceItemConfirm({
  isOpen,
  currentProductName,
  newProductName,
  onCancel,
  onConfirm,
}: Props) {
  return (
    <Modal isOpen={isOpen} onClose={onCancel} title="Replace item in cart?" maxWidthClass="max-w-sm">
      <p className="text-[14.5px] leading-relaxed text-cocoa-soft">
        FuzzyCorner orders include only one product at a time. Your cart
        already has <strong className="text-cocoa">{currentProductName}</strong>.
        Would you like to replace it with{" "}
        <strong className="text-cocoa">{newProductName}</strong>?
      </p>
      <div className="mt-6 flex gap-3">
        <button type="button" onClick={onCancel} className="btn-secondary flex-1">
          Keep current item
        </button>
        <button type="button" onClick={onConfirm} className="btn-primary flex-1">
          Replace item
        </button>
      </div>
    </Modal>
  );
}
