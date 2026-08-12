import { useState } from "react";
import About from "./components/About";
import CartDrawer from "./components/CartDrawer";
import Categories from "./components/Categories";
import CheckoutModal from "./components/CheckoutModal";
import Contact from "./components/Contact";
import CustomBouquet from "./components/CustomBouquet";
import CustomBouquetModal from "./components/CustomBouquetModal";
import FeaturedBouquets from "./components/FeaturedBouquets";
import FloatingButtons from "./components/FloatingButtons";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import HowToOrder from "./components/HowToOrder";
import Navbar from "./components/Navbar";
import Occasions from "./components/Occasions";
import OrderConfirmation from "./components/OrderConfirmation";
import ProductCatalogue from "./components/ProductCatalogue";
import ProductCustomizeModal from "./components/ProductCustomizeModal";
import ReplaceItemConfirm from "./components/ReplaceItemConfirm";
import Testimonials from "./components/Testimonials";
import type { CartItem, CustomerDetails, Product } from "./data/types";
import { CartProvider, useCart } from "./hooks/useCart";

interface PendingReplace {
  newItem: CartItem;
  currentName: string;
  newName: string;
}

interface ConfirmedOrder {
  orderId: string;
  item: CartItem;
  customer: CustomerDetails;
}

function AppContent() {
  const cart = useCart();

  const [customizeProduct, setCustomizeProduct] = useState<Product | null>(null);
  const [initialVariantId, setInitialVariantId] = useState<string | undefined>(undefined);
  const [pendingReplace, setPendingReplace] = useState<PendingReplace | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [customBouquetOpen, setCustomBouquetOpen] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  const tryAddToCart = (item: CartItem) => {
    const added = cart.addItem(item);
    if (!added && cart.item) {
      setPendingReplace({
        newItem: item,
        currentName: cart.item.productName,
        newName: item.productName,
      });
      return;
    }
    setCustomizeProduct(null);
    cart.openCart();
  };

  const handleQuickAdd = (product: Product) => {
    const variant =
      product.variants.find((v) => v.available !== false) ?? product.variants[0];
    tryAddToCart({
      productId: product.id,
      productName: product.name,
      variantId: variant.id,
      variantLabel: variant.label,
      price: variant.price,
      image: product.image,
      customization: {},
    });
  };

  const handleViewOptions = (product: Product) => {
    setInitialVariantId(undefined);
    setCustomizeProduct(product);
  };

  const handleSelectVariantFromCatalogue = (product: Product, variantId: string) => {
    setInitialVariantId(variantId);
    setCustomizeProduct(product);
  };

  const handleConfirmReplace = () => {
    if (!pendingReplace) return;
    cart.replaceItem(pendingReplace.newItem);
    setPendingReplace(null);
    setCustomizeProduct(null);
    cart.openCart();
  };

  const handleOrderPlaced = (orderId: string, customer: CustomerDetails) => {
    if (!cart.item) return;
    setConfirmedOrder({ orderId, item: cart.item, customer });
    setCheckoutOpen(false);
    cart.closeCart();
    cart.removeItem();
  };

  return (
    <div className="min-h-screen bg-ivory">
      <Navbar />
      <main>
        <Hero />
        <FeaturedBouquets onViewOptions={handleViewOptions} onQuickAdd={handleQuickAdd} />
        <ProductCatalogue onSelectVariant={handleSelectVariantFromCatalogue} />
        <Categories />
        <CustomBouquet onOpen={() => setCustomBouquetOpen(true)} />
        <Occasions />
        <About />
        <Testimonials />
        <HowToOrder />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />

      <ProductCustomizeModal
        product={customizeProduct}
        isOpen={!!customizeProduct}
        onClose={() => setCustomizeProduct(null)}
        onAddToCart={tryAddToCart}
        initialVariantId={initialVariantId}
      />

      <ReplaceItemConfirm
        isOpen={!!pendingReplace}
        currentProductName={pendingReplace?.currentName}
        newProductName={pendingReplace?.newName}
        onCancel={() => setPendingReplace(null)}
        onConfirm={handleConfirmReplace}
      />

      <CustomBouquetModal
        isOpen={customBouquetOpen}
        onClose={() => setCustomBouquetOpen(false)}
      />

      <CartDrawer
        onCheckout={() => {
          cart.closeCart();
          setCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        onOrderPlaced={handleOrderPlaced}
      />

      <OrderConfirmation
        isOpen={!!confirmedOrder}
        onClose={() => setConfirmedOrder(null)}
        orderId={confirmedOrder?.orderId ?? null}
        item={confirmedOrder?.item ?? null}
        customer={confirmedOrder?.customer ?? null}
      />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
