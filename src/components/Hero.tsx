export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-[110px] pb-16 sm:pt-[130px] sm:pb-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grain" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-sand/60 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-wine/[0.06] blur-3xl" />

      <div className="container-fc relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <div className="animate-fadeUp">
          <span className="eyebrow">
            <span className="h-1 w-1 rounded-full bg-wine" />
            fuzzycorner_official · Bangalore
          </span>

          <h1 className="mt-5 text-balance font-display text-[42px] leading-[1.08] text-cocoa sm:text-[54px] lg:text-[60px]">
            Beautiful Bouquets,
            <br />
            Made for Beautiful Moments.
          </h1>

          <p className="mt-5 max-w-md text-[16.5px] leading-relaxed text-cocoa-soft">
            Thoughtfully crafted bouquets and gifts to make every special
            moment unforgettable — hand-tied and delivered across Karnataka.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a href="#bouquets" className="btn-primary">
              Shop Bouquets
            </a>
            <a href="#how-to-order" className="btn-secondary">
              Order Now
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-[13.5px] text-cocoa-soft">
            <span className="inline-flex items-center gap-2">
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true"><path d="M2 7.5 6 11l7-8" stroke="#7A2331" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
              Hand-tied, made to order
            </span>
            <span className="inline-flex items-center gap-2">
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true"><path d="M2 7.5 6 11l7-8" stroke="#7A2331" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
              Delivery across Karnataka
            </span>
            <span className="inline-flex items-center gap-2">
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true"><path d="M2 7.5 6 11l7-8" stroke="#7A2331" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
              Order easily on WhatsApp
            </span>
          </div>
        </div>

        <div className="relative animate-bloom [animation-delay:150ms]">
          <div className="relative mx-auto max-w-[440px] rounded-card bg-ivory-soft p-3 shadow-lift ring-1 ring-cocoa/[0.06]">
            <img
              src="/images/hero-bouquet.svg"
              alt="FuzzyCorner's signature mixed rose and lily bouquet, hand-tied in dark wrapping paper"
              width={700}
              height={700}
              className="w-full rounded-xl2"
            />
          </div>
          <div className="absolute -bottom-5 left-1/2 w-[85%] -translate-x-1/2 rounded-xl2 bg-cocoa px-5 py-3.5 shadow-lift sm:w-auto">
            <p className="text-center font-display text-[15px] italic text-ivory-soft">
              "Every stem, chosen with care."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
