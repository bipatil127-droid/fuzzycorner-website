export default function About() {
  return (
    <section id="about" className="container-fc py-16 sm:py-24">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="order-2 lg:order-1">
          <span className="eyebrow">About FuzzyCorner</span>
          <h2 className="mt-3 text-balance text-[32px] sm:text-[38px]">
            Bouquets made with care, from Bangalore
          </h2>

          {/* EDITABLE: Replace this paragraph with your own FuzzyCorner story. */}
          <p className="mt-5 text-[15.5px] leading-relaxed text-cocoa-soft">
            FuzzyCorner is a small, home-grown bouquet business based in
            Bangalore, Karnataka. Every order is hand-tied and prepared with
            attention to detail — because a bouquet should feel personal, not
            mass-produced.
          </p>

          {/* EDITABLE: Add your own founding story here if you'd like to share it. */}
          <p className="mt-4 text-[15.5px] leading-relaxed text-cocoa-soft">
            What started as a love for flowers has grown into FuzzyCorner —
            a place to find thoughtfully arranged bouquets for the people
            and moments that matter to you.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { title: "Quality", body: "Fresh stems, arranged with care." },
              { title: "Creativity", body: "Every bouquet, thoughtfully composed." },
              { title: "Experience", body: "Simple ordering, honest communication." },
            ].map((item) => (
              <div key={item.title} className="rounded-xl2 bg-sand-light p-4">
                <h3 className="font-display text-[16px] text-cocoa">{item.title}</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-cocoa-soft">{item.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <div className="overflow-hidden rounded-card shadow-soft ring-1 ring-cocoa/[0.06]">
            <img
              src="/images/about-corner.svg"
              alt="Illustration of a florist's worktable with ribbon, shears and loose blooms"
              loading="lazy"
              className="w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
