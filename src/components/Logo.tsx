/** An eye whose lower lid is a smile. */
export function LogoMark({ className, light }: { className?: string; light?: boolean }) {
  const blue = light ? "#fff" : "#2342e0";
  return (
    <svg viewBox="0 0 64 56" className={className} aria-hidden="true">
      <path d="M4 27C11 12 21 5 32 5s21 7 28 22" fill="none" stroke={blue} strokeWidth="6" strokeLinecap="round" />
      <circle cx="32" cy="22.500" r="9.500" fill={blue} />
      <circle cx="35.500" cy="19" r="2.800" fill={light ? "#2342e0" : "#fff"} />
      <path d="M5 34c8 4.500 17 6.500 27 6.500S51 38.500 59 34c-3 12-13 19-27 19S8 46 5 34Z" fill="#e8432f" />
      <path d="M12.500 39.200c6 2.100 12.500 3.100 19.500 3.100s13.500-1 19.500-3.100c-2 3.800-8.500 6.300-19.500 6.300s-17.500-2.500-19.500-6.300Z" fill="#fff" />
    </svg>
  );
}

export function Logo({ light }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark light={light} className="h-10 w-auto shrink-0" />
      <span className="leading-none">
        <span className={`block font-display text-[1.375rem] font-extrabold tracking-[-0.03em] ${light ? "text-white" : "text-ink"}`}>Sampoorna</span>
        <span className={`mt-1 block whitespace-nowrap text-[0.8125rem] font-medium ${light ? "text-white/80" : "text-ink-soft"}`}>Eye and Dental Hospital</span>
      </span>
    </span>
  );
}
