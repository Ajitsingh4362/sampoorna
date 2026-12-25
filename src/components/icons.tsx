const base = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
type P = { className?: string };
export const Phone = ({ className = "size-5" }: P) => (
  <svg {...base} className={className}><path d="M5 3h3.500l2 5-2.500 1.700a13 13 0 0 0 6.300 6.300L16 13.500l5 2V19a2 2 0 0 1-2.200 2A17 17 0 0 1 3 5.200 2 2 0 0 1 5 3Z" /></svg>
);
export const Arrow = ({ className = "size-5" }: P) => (
  <svg {...base} className={className}><path d="M4 12h16m-6-6 6 6-6 6" /></svg>
);
export const Pin = ({ className = "size-5" }: P) => (
  <svg {...base} className={className}><path d="M12 21s7-6.200 7-11.500a7 7 0 0 0-14 0C5 14.800 12 21 12 21Z" /><circle cx="12" cy="9.500" r="2.500" /></svg>
);
export const Calendar = ({ className = "size-5" }: P) => (
  <svg {...base} className={className}><path d="M4 6h16v14H4zM4 10h16M8 3v4m8-4v4" /></svg>
);
export const WhatsApp = ({ className = "size-5" }: P) => (
  <svg {...base} className={className}><path d="M3.500 20.500 5 16a8.500 8.500 0 1 1 3.300 3.200Z" /><path d="M9 8.500c0 3.500 3 6.500 6.500 6.500l.5-1.800-2-1-1 .9a5 5 0 0 1-2-2l.9-1-1-2Z" fill="currentColor" stroke="none" /></svg>
);
