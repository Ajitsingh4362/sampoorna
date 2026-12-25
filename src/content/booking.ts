import type { Day } from "./dates";
import { clinics, hospital, type Dept } from "./hospital";
import { wa } from "./links";

export const cleanPhone = (raw: string) => raw.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");

export const checkPatient = (name: string, phone: string) => ({
  name: name.trim() ? undefined : "Write the patient's name.",
  phone: /^[6-9]\d{9}$/.test(cleanPhone(phone)) ? undefined : "Write a 10 digit mobile number.",
});

/** The WhatsApp link that carries a filled-in appointment request. */
export function requestLink(r: { dept: Dept; day: Day; name: string; phone: string; time?: string; service?: string; note?: string }) {
  return wa([
    `Appointment request: ${hospital.name}`,
    `Department: ${clinics[r.dept].label} (${clinics[r.dept].doctor})`,
    `Day: ${r.day.long}, ${r.day.date} ${r.day.month} ${r.day.iso.slice(0, 4)}`,
    r.time && `Time: ${r.time}`,
    r.service && `For: ${r.service}`,
    `Patient: ${r.name.trim()}`,
    `Mobile: ${cleanPhone(r.phone)}`,
    r.note?.trim() && `Note: ${r.note.trim()}`,
  ].filter(Boolean).join("\n"));
}
