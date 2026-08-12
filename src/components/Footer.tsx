import { businessConfig } from "../config/business";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "Bouquets", href: "#bouquets" },
  { label: "Categories", href: "#categories" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-cocoa/10 bg-ivory-deep">
      <div className="container-fc py-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-wine font-display text-[15px] text-ivory-soft">
                F
              </span>
              <span className="font-display text-[19px] text-cocoa">
                {businessConfig.name}
              </span>
            </div>
            <p className="mt-3 max-w-[240px] text-[13.5px] leading-relaxed text-cocoa-soft">
              {businessConfig.tagline}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-wide text-cocoa-faint">
              Explore
            </h4>
            <ul className="mt-3 space-y-2">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-[13.5px] text-cocoa-soft transition-colors hover:text-wine">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-wide text-cocoa-faint">
              Contact
            </h4>
            <ul className="mt-3 space-y-2 text-[13.5px] text-cocoa-soft">
              <li>WhatsApp: {businessConfig.whatsappDisplay}</li>
              <li>Phone: {businessConfig.phoneDisplay}</li>
              <li>Instagram: {businessConfig.instagramHandle}</li>
              <li className="pt-1 text-cocoa-faint">{businessConfig.location}</li>
              <li className="text-cocoa-faint">
                Delivery across {businessConfig.serviceArea}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-cocoa/10 pt-6 sm:flex-row">
          <p className="text-[12.5px] text-cocoa-faint">
            © {new Date().getFullYear()} {businessConfig.name}. All rights reserved.
          </p>
          <p className="text-[12.5px] text-cocoa-faint">
            Made with care in {businessConfig.location}.
          </p>
        </div>
      </div>
    </footer>
  );
}
