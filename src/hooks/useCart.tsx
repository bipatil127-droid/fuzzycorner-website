import { createContext, useContext, useState, type ReactNode } from "react";
import type { CartItem } from "../data/types";

interface CartContextValue {
  item: CartItem | null;
  /** Attempts to set the cart item. Returns false (and does nothing) if a
   *  DIFFERENT product is already in the cart — caller should show the
   *  "replace current item?" prompt and call replaceItem() if confirmed. */
  addItem: (newItem: CartItem) => boolean;
  replaceItem: (newItem: CartItem) => void;
  removeItem: () => void;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [item, setItem] = useState<CartItem | null>(null);
  const [isCartOpen, setCartOpen] = useState(false);

  const addItem = (newItem: CartItem): boolean => {
    if (item && item.productId !== newItem.productId) {
      return false; // caller must confirm replacement
    }
    setItem(newItem);
    return true;
  };

  const replaceItem = (newItem: CartItem) => setItem(newItem);
  const removeItem = () => setItem(null);

  return (
    <CartContext.Provider
      value={{
        item,
        addItem,
        replaceItem,
        removeItem,
        isCartOpen,
        openCart: () => setCartOpen(true),
        closeCart: () => setCartOpen(false),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
