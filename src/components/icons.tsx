const base = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
type P = { className?: string };
const icon = (d: React.ReactNode) => function Icon({ className = "size-5 shrink-0" }: P) { return <svg {...base} className={className}>{d}</svg>; };

export const Phone = icon(<path d="M5 3h3.500l2 5-2.500 1.700a13 13 0 0 0 6.300 6.300L16 13.500l5 2V19a2 2 0 0 1-2.200 2A17 17 0 0 1 3 5.200 2 2 0 0 1 5 3Z" />);
export const Arrow = icon(<path d="M4 12h16m-6-6 6 6-6 6" />);
export const Out = icon(<path d="M7 17 17 7M8 7h9v9" />);
export const Pin = icon(<><path d="M12 21s7-6.200 7-11.500a7 7 0 0 0-14 0C5 14.800 12 21 12 21Z" /><circle cx="12" cy="9.500" r="2.500" /></>);
export const Calendar = icon(<path d="M4 6h16v14H4zM4 10h16M8 3v4m8-4v4" />);
export const Clock = icon(<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.500 2" /></>);
export const Check = icon(<path d="m5 12.500 4.500 4.500L19 7.500" />);
export const Eye = icon(<><path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12Z" /><circle cx="12" cy="12" r="3" /></>);
export const Tooth = icon(<path d="M8 3.500c2 0 2.500 1 4 1s2-1 4-1c3 0 4.500 2.300 4.500 5 0 3-1.500 4.500-2 7.500-.4 2.700-.8 4.500-2.200 4.500-2 0-1.300-6-4.300-6s-2.300 6-4.300 6c-1.400 0-1.800-1.800-2.200-4.500-.5-3-2-4.500-2-7.500 0-2.700 1.500-5 4.500-5Z" />);
export const WhatsApp = icon(<><path d="M3.500 20.500 5 16a8.500 8.500 0 1 1 3.300 3.200Z" /><path d="M9 8.500c0 3.500 3 6.500 6.500 6.500l.5-1.800-2-1-1 .9a5 5 0 0 1-2-2l.9-1-1-2Z" fill="currentColor" stroke="none" /></>);
