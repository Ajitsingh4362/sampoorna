import { clinics, hospital, type Dept } from "./hospital";

export type Day = { iso: string; weekday: number; date: number; short: string; long: string; month: string };

const WEEK = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTH = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// India has one time zone with no daylight saving, so a fixed shift is exact on any device
const inIndia = (ms: number) => new Date(ms + 5.5 * 3600_000);

export function upcomingDays(nowMs: number, count: number): Day[] {
  return Array.from({ length: count }, (_, i) => {
    const d = inIndia(nowMs + i * 86400_000);
    const weekday = d.getUTCDay();
    return {
      iso: d.toISOString().slice(0, 10),
      weekday,
      date: d.getUTCDate(),
      short: WEEK[weekday].slice(0, 3),
      long: WEEK[weekday],
      month: MONTH[d.getUTCMonth()],
    };
  });
}

/** The next clinic dates of a department. Today counts until closing time. */
export function clinicDates(dept: Dept, nowMs: number, count: number): Day[] {
  const closed = inIndia(nowMs).getUTCHours() >= hospital.closesAt;
  return upcomingDays(nowMs, 60)
    .filter((d, i) => clinics[dept].days.includes(d.weekday) && !(i === 0 && closed))
    .slice(0, count);
}
