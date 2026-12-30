export function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  const main = light ? "text-cream" : "text-forest";
  const sub = light ? "text-cream/65" : "text-earth";
  return (
    <span className="flex items-center gap-3">
      <span
        className={`relative grid place-items-center rounded-full border ${
          light ? "border-cream/40" : "border-forest/25"
        } ${compact ? "h-9 w-9" : "h-11 w-11"}`}
      >
        <svg viewBox="0 0 32 32" fill="none" className={compact ? "h-5 w-5" : "h-6 w-6"} aria-hidden="true">
          <path
            d="M25 7C13.5 7 7 12.2 7 20.6c0 2.3.7 4.2 1.9 5.7M25 7c0 11-5.5 15.6-12.2 16"
            stroke="currentColor"
            className={main}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path
            d="M8.9 26.3c1-4.8 5.2-9.6 10.7-12"
            stroke="currentColor"
            className={main}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-serif text-[17px] tracking-[0.01em] sm:text-[19px] ${main}`}>Home Grown</span>
        <span className={`mt-1 text-[8.5px] font-medium uppercase tracking-[0.42em] sm:text-[9px] ${sub}`}>
          Harvesting
        </span>
      </span>
    </span>
  );
}
