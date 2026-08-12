import { businessConfig } from "../config/business";
import { buildGeneralEnquiryMessage, buildWhatsAppLink } from "../utils/whatsapp";

export default function Contact() {
  return (
    <section id="contact" className="container-fc py-16 sm:py-24">
      <div className="mx-auto max-w-xl text-center">
        <span className="eyebrow justify-center">Get in Touch</span>
        <h2 className="mt-3 text-balance text-[32px] sm:text-[38px]">
          Let's get your bouquet ready
        </h2>
        <p className="mt-3 text-[15.5px] leading-relaxed text-cocoa-soft">
          Based in {businessConfig.location} · Delivery across{" "}
          {businessConfig.serviceArea}
        </p>
      </div>

      <div className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
        <a
          href={buildWhatsAppLink(buildGeneralEnquiryMessage())}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-3 rounded-card bg-ivory-soft p-6 text-center shadow-soft ring-1 ring-cocoa/[0.06] transition-transform hover:-translate-y-1"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366]/12">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Z" stroke="#25D366" strokeWidth="1.5"/>
              <path d="M8.5 8.3c.2-.5.5-.5.8-.5h.6c.2 0 .5 0 .7.5.3.6.9 2 1 2.1.1.2.1.4 0 .6-.2.3-.3.4-.5.6-.2.2-.4.4-.2.8.3.5 1.1 1.6 2.3 2.3.8.5 1.1.4 1.4.4.3-.1 1-.4 1.2-.8.2-.4.2-.7.1-.8-.1-.1-.2-.2-.5-.3-.3-.1-1.6-.8-1.8-.9-.2-.1-.4-.1-.6.1-.2.2-.6.8-.8 1-.1.2-.3.2-.5.1-.3-.1-1.1-.4-2.1-1.3-.8-.7-1.3-1.6-1.5-1.9-.1-.3 0-.4.1-.5l.4-.5c.1-.1.2-.3.2-.5.1-.1 0-.3 0-.4Z" fill="#25D366"/>
            </svg>
          </span>
          <span className="text-[13.5px] font-semibold text-cocoa">WhatsApp</span>
          <span className="font-mono text-[12.5px] text-cocoa-soft">
            {businessConfig.whatsappDisplay}
          </span>
        </a>

        <a
          href={`tel:${businessConfig.phoneNumber}`}
          className="flex flex-col items-center gap-3 rounded-card bg-ivory-soft p-6 text-center shadow-soft ring-1 ring-cocoa/[0.06] transition-transform hover:-translate-y-1"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-wine-50">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.9 21 3 13.1 3 3.9c0-.5.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.4 0 .8-.2 1.1L6.6 10.8Z" stroke="#7A2331" strokeWidth="1.5" strokeLinejoin="round"/>
            </svg>
          </span>
          <span className="text-[13.5px] font-semibold text-cocoa">Call</span>
          <span className="font-mono text-[12.5px] text-cocoa-soft">
            {businessConfig.phoneDisplay}
          </span>
        </a>

        <a
          href={businessConfig.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-3 rounded-card bg-ivory-soft p-6 text-center shadow-soft ring-1 ring-cocoa/[0.06] transition-transform hover:-translate-y-1"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gilt/15">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" stroke="#A9834B" strokeWidth="1.5"/>
              <circle cx="12" cy="12" r="4" stroke="#A9834B" strokeWidth="1.5"/>
              <circle cx="17.2" cy="6.8" r="1.1" fill="#A9834B"/>
            </svg>
          </span>
          <span className="text-[13.5px] font-semibold text-cocoa">Instagram</span>
          <span className="font-mono text-[12.5px] text-cocoa-soft">
            {businessConfig.instagramHandle}
          </span>
        </a>
      </div>
    </section>
  );
}
