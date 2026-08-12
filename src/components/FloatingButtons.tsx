import { businessConfig } from "../config/business";
import { buildGeneralEnquiryMessage, buildWhatsAppLink } from "../utils/whatsapp";

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href={`tel:${businessConfig.phoneNumber}`}
        aria-label="Call FuzzyCorner"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-ivory-soft text-cocoa shadow-lift ring-1 ring-cocoa/10 transition-transform hover:-translate-y-0.5 sm:h-11 sm:w-11"
      >
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.9 21 3 13.1 3 3.9c0-.5.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.4 0 .8-.2 1.1L6.6 10.8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
        </svg>
      </a>
      <a
        href={buildWhatsAppLink(buildGeneralEnquiryMessage())}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with FuzzyCorner on WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift transition-transform hover:-translate-y-0.5"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Z" fill="white" opacity="0.001"/>
          <path d="M8.5 8.3c.2-.5.5-.5.8-.5h.6c.2 0 .5 0 .7.5.3.6.9 2 1 2.1.1.2.1.4 0 .6-.2.3-.3.4-.5.6-.2.2-.4.4-.2.8.3.5 1.1 1.6 2.3 2.3.8.5 1.1.4 1.4.4.3-.1 1-.4 1.2-.8.2-.4.2-.7.1-.8-.1-.1-.2-.2-.5-.3-.3-.1-1.6-.8-1.8-.9-.2-.1-.4-.1-.6.1-.2.2-.6.8-.8 1-.1.2-.3.2-.5.1-.3-.1-1.1-.4-2.1-1.3-.8-.7-1.3-1.6-1.5-1.9-.1-.3 0-.4.1-.5l.4-.5c.1-.1.2-.3.2-.5.1-.1 0-.3 0-.4Z" fill="white"/>
          <path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Z" stroke="white" strokeWidth="0" fill="none"/>
          <path fillRule="evenodd" clipRule="evenodd" d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8l.2.4-.9 3.3 3.4-.9.4.2A8.5 8.5 0 1 0 12 3.5Zm0-1.5a10 10 0 0 1 8.6 15L22 22l-5.4-1.4A10 10 0 1 1 12 2Z" fill="white"/>
        </svg>
      </a>
    </div>
  );
}
