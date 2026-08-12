export default function Testimonials() {
  const placeholders = [1, 2, 3];

  return (
    <section className="bg-sand/50 py-16 sm:py-24">
      <div className="container-fc">
        <div className="mx-auto max-w-xl text-center">
          <span className="eyebrow justify-center">Testimonials</span>
          <h2 className="mt-3 text-balance text-[32px] sm:text-[38px]">
            What customers say
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-cocoa-soft">
            We're just getting started — genuine reviews will appear here as
            they come in.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {placeholders.map((n) => (
            <div
              key={n}
              className="flex min-h-[180px] flex-col items-center justify-center rounded-card border border-dashed border-cocoa/15 bg-ivory-soft/60 p-7 text-center"
            >
              <svg width="26" height="20" viewBox="0 0 26 20" fill="none" aria-hidden="true" className="opacity-25">
                <path d="M0 20V11.5C0 5.15 3.9 1 9.75 0l1 3.25C6.9 4.5 4.7 7 4.5 10.5H10V20H0Zm14.25 0V11.5c0-6.35 3.9-10.5 9.75-11.5l1 3.25C21.15 4.5 18.95 7 18.75 10.5h5.5V20h-10Z" fill="#3B2A20"/>
              </svg>
              <p className="mt-3 font-display text-[16px] italic text-cocoa-faint">
                Your review could appear here.
              </p>
              <span className="mt-2 font-mono text-[11px] uppercase tracking-wide text-cocoa-faint/70">
                Placeholder
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
