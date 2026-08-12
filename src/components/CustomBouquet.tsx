interface Props {
  onOpen: () => void;
}

export default function CustomBouquet({ onOpen }: Props) {
  return (
    <section className="container-fc py-4 sm:py-6">
      <div className="flex flex-col items-center gap-5 rounded-card bg-cocoa px-6 py-9 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-gilt-light">
            Want something unique?
          </span>
          <h3 className="mt-2 font-display text-[24px] text-ivory-soft">
            Create a custom bouquet designed around your idea.
          </h3>
        </div>
        <button
          type="button"
          onClick={onOpen}
          className="inline-flex flex-shrink-0 items-center justify-center gap-2 rounded-full bg-ivory-soft px-6 py-3.5 text-[14.5px] font-semibold text-cocoa transition-all duration-300 hover:bg-white hover:-translate-y-0.5"
        >
          Create Custom Bouquet
        </button>
      </div>
    </section>
  );
}
