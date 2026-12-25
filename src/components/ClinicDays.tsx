"use client";
import Link from "next/link";
import { clinics, hospital, type Dept } from "@/content/hospital";
import { clinicDates } from "@/content/dates";
import { useNow } from "./useNow";
import { Arrow } from "./icons";

const fallback = [
  { dept: "eye", long: "Sunday" }, { dept: "dental", long: "Tuesday" }, { dept: "dental", long: "Thursday" }, { dept: "dental", long: "Saturday" },
] as const;

/** The next four days a doctor is here. Dates are worked out in the browser, so they never go stale. */
export function ClinicDays() {
  const now = useNow();
  const days = now
    ? (["eye", "dental"] as Dept[]).flatMap((dept) => clinicDates(dept, now, 4).map((d) => ({ ...d, dept }))).sort((a, b) => a.iso.localeCompare(b.iso)).slice(0, 4)
    : fallback.map((d) => ({ ...d, iso: "", date: "", month: "" }));
  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-4">
      {days.map((d) => (
        <li key={d.long + d.iso}>
          <Link prefetch={false} href={`/appointment?for=${d.dept}${d.iso && `&date=${d.iso}`}`}
            className={`group flex h-full items-center gap-5 px-5 py-5 transition-colors lg:flex-col lg:items-start lg:gap-3 lg:px-7 lg:py-8 ${d.dept === "eye" ? "bg-mist hover:bg-[#d9e0ff]" : "bg-blush hover:bg-[#ffdad2]"}`}>
            <span className={`w-[4.5rem] shrink-0 font-display text-[3.25rem] leading-none font-extrabold tracking-[-0.04em] tabular-nums lg:text-[4.5rem] ${d.dept === "eye" ? "text-cobalt" : "text-coral"}`}>{d.date || "\u00a0"}</span>
            <span className="grow">
              <span className="block font-display text-xl font-bold">{d.long}{d.month && `, ${d.month}`}</span>
              <span className="block text-ink-soft">{clinics[d.dept].label}, {hospital.hours}</span>
            </span>
            <span className="flex items-center gap-2 font-semibold"><span className="hidden lg:inline">Book this day</span><Arrow className="size-5 transition-transform group-hover:translate-x-1" /></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
