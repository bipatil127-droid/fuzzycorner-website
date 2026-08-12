const OCCASIONS = [
  { label: "Birthdays", icon: "M12 2v4M8 6c0 2 1.5 2 1.5 4S8 12 8 14h8c0-2-1.5-2-1.5-4S16 8 16 6M6 14h12v6H6z" },
  { label: "Anniversaries", icon: "M12 21s-7-4.35-9.5-8.5C.9 9 2.5 5.5 6 5.5c2 0 3.5 1.2 4 2.5.5-1.3 2-2.5 4-2.5 3.5 0 5.1 3.5 3.5 7C19 16.65 12 21 12 21Z" },
  { label: "Graduations", icon: "M2 9l10-4 10 4-10 4-10-4Zm5 2.4V16c0 1.5 2.5 3 5 3s5-1.5 5-3v-4.6" },
  { label: "Special surprises", icon: "M12 3v3M5 8l2 2M19 8l-2 2M4 15h16l-1.5 5h-13L4 15Zm2-4a6 6 0 0 1 12 0" },
  { label: "Gifts", icon: "M4 9h16v11H4zM4 9V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3M12 4v16M4 9c2-2 4 2 8 2s6-4 8-2" },
  { label: "Celebrations", icon: "M6 3s1 1 1 3-1 3-1 3M12 2s1 1 1 3-1 3-1 3M18 3s1 1 1 3-1 3-1 3M4 20l4-9 4 6 4-8 4 11H4Z" },
];

export default function Occasions() {
  return (
    <section className="container-fc py-16 sm:py-20">
      <div className="mx-auto max-w-xl text-center">
        <span className="eyebrow justify-center">For Every Moment</span>
        <h2 className="mt-3 text-balance text-[32px] sm:text-[38px]">
          Whatever the occasion
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {OCCASIONS.map((o) => (
          <div
            key={o.label}
            className="flex flex-col items-center gap-3 rounded-xl2 bg-ivory-soft px-4 py-7 text-center shadow-soft ring-1 ring-cocoa/[0.05] transition-transform hover:-translate-y-1"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-wine-50">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d={o.icon} stroke="#7A2331" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="text-[13.5px] font-semibold text-cocoa-light">
              {o.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
