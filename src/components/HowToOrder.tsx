const STEPS = [
  {
    n: "01",
    title: "Choose your bouquet",
    body: "Browse the price list and pick a flower and size you love.",
  },
  {
    n: "02",
    title: "Customize your order",
    body: "Add chocolates, choose a wrapping style, or include a message.",
  },
  {
    n: "03",
    title: "Pay via UPI & confirm on WhatsApp",
    body: "Complete payment and we'll confirm your order and delivery.",
  },
];

export default function HowToOrder() {
  return (
    <section id="how-to-order" className="bg-cocoa py-16 sm:py-24">
      <div className="container-fc">
        <div className="mx-auto max-w-xl text-center">
          <span className="eyebrow justify-center text-gilt-light">How to Order</span>
          <h2 className="mt-3 text-balance text-[32px] text-ivory-soft sm:text-[38px]">
            Three simple steps
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {STEPS.map((step) => (
            <div key={step.n} className="relative pl-1">
              <span className="font-display text-[46px] leading-none text-gilt/40">
                {step.n}
              </span>
              <h3 className="mt-3 font-display text-[21px] text-ivory-soft">
                {step.title}
              </h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-ivory-soft/65">
                {step.body}
              </p>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-12 max-w-lg text-center text-[13.5px] text-ivory-soft/60">
          Delivery charges are confirmed based on your location, over
          WhatsApp — before you pay.
        </p>
      </div>
    </section>
  );
}
