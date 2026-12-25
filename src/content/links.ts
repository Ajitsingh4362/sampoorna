import { hospital } from "./hospital";

export const tel = (n: string) => `tel:+91${n}`;
export const showPhone = (n: string) => `${n.slice(0, 5)} ${n.slice(5)}`;
export const wa = (text: string) => `https://wa.me/${hospital.whatsapp}?text=${encodeURIComponent(text)}`;
export const waHello = wa("Hello Sampoorna Eye and Dental Hospital, I want to ask about an appointment.");
