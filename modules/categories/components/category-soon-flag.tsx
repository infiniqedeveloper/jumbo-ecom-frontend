export default function CategorySoonFlag() {
  return (
    <span
      className="category-soon-flag pointer-events-none absolute top-1/2 -left-1 z-10 flex h-9 w-[18px] items-center justify-center overflow-hidden rounded-l-md rounded-r-sm bg-gradient-to-b from-[#f8d56a] via-brand-accent to-[#e0a20c] shadow-[1px_2px_4px_rgba(31,41,55,0.24)]"
      aria-label="Coming soon"
    >
      <span className="category-soon-flag-shine pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent via-white/80 to-transparent" />
      <span className="relative rotate-180 text-[8px] leading-none font-extrabold tracking-[0.14em] text-brand-secondary uppercase [writing-mode:vertical-rl]">
        Soon
      </span>
    </span>
  );
}
