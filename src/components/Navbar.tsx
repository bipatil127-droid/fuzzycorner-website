import { useEffect, useState } from "react";
import { useCart } from "../hooks/useCart";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "Bouquets", href: "#bouquets" },
  { label: "Categories", href: "#categories" },
  { label: "About", href: "#about" },
  { label: "How to Order", href: "#how-to-order" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { item, openCart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-ivory-soft/90 backdrop-blur-md shadow-soft"
          : "bg-transparent"
      }`}
    >
      <nav className="container-fc flex h-[68px] items-center justify-between">
        <a href="#home" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-wine font-display text-[17px] text-ivory-soft">
            F
          </span>
          <span className="font-display text-[21px] tracking-tight text-cocoa">
            FuzzyCorner
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[14.5px] font-medium text-cocoa-light transition-colors hover:text-wine"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openCart}
            aria-label={`Open cart${item ? ", 1 item" : ""}`}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-cocoa transition-colors hover:bg-cocoa/5"
          >
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6h15l-1.5 9h-12L6 6Zm0 0L5 3H2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="9" cy="20" r="1.4" fill="currentColor" />
              <circle cx="17" cy="20" r="1.4" fill="currentColor" />
            </svg>
            {item && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-wine text-[10px] font-bold text-ivory-soft">
                1
              </span>
            )}
          </button>

          <a href="#bouquets" className="btn-primary hidden sm:inline-flex !px-5 !py-2.5 text-[13.5px]">
            Order Now
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full text-cocoa transition-colors hover:bg-cocoa/5 lg:hidden"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              {menuOpen ? (
                <path d="M2 2L18 18M18 2L2 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              ) : (
                <path d="M2 5h16M2 10h16M2 15h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      <div
        className={`lg:hidden overflow-hidden bg-ivory-soft/95 backdrop-blur-md shadow-soft transition-[max-height,opacity] duration-300 ease-out ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="container-fc flex flex-col gap-1 py-3">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-xl2 px-3 py-3 text-[15px] font-medium text-cocoa transition-colors hover:bg-cocoa/5"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#bouquets"
            onClick={() => setMenuOpen(false)}
            className="btn-primary mt-2 w-full"
          >
            Order Now
          </a>
        </div>
      </div>
    </header>
  );
}
