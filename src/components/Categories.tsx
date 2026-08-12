import { categories } from "../data/categories";

export default function Categories() {
  const others = categories.filter((c) => !c.live);

  return (
    <section id="categories" className="container-fc py-16 sm:py-24">
      <div className="mx-auto max-w-xl text-center">
        <span className="eyebrow justify-center">More from FuzzyCorner</span>
        <h2 className="mt-3 text-balance text-[32px] sm:text-[38px]">
          More ways to gift, on the way
        </h2>
        <p className="mt-3 text-[15.5px] leading-relaxed text-cocoa-soft">
          We're expanding beyond flowers. Here's what's brewing.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {others.map((cat) => (
          <div
            key={cat.id}
            className="relative overflow-hidden rounded-card border border-dashed border-gilt/40 bg-sand-light p-8 text-center"
          >
            <span className="text-[34px]" aria-hidden="true">
              {cat.emoji}
            </span>
            <h3 className="mt-4 font-display text-[21px] text-cocoa">
              {cat.name}
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-cocoa-soft">
              {cat.description}
            </p>
            <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-cocoa/[0.06] px-4 py-1.5 font-mono text-[11px] uppercase tracking-wide text-cocoa-light">
              Coming Soon
            </span>
            <p className="mt-3 text-[12.5px] text-cocoa-faint">
              We're preparing something special. New products will be added
              soon.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
