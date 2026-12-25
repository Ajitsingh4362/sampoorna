"use client";
import Link from "next/link";
import { clinics, type Dept } from "@/content/hospital";
import { upcomingDays } from "@/content/dates";
import { useNow } from "./useNow";
import { Eye, Tooth } from "./icons";

const NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** Seven days from today, with the clinic that is open on each. */
export function WeekBoard() {
  const now = useNow();
  const days = now ? upcomingDays(now, 7) : NAMES.map((long, weekday) => ({ long, weekday, short: long.slice(0, 3), iso: "", date: 0, month: "" }));
  return (
    <ul className="grid gap-2 sm:grid-cols-7">
      {days.map((d, i) => {
        const dept = (["eye", "dental"] as Dept[]).find((k) => clinics[k].days.includes(d.weekday));
        const when = <><span className="font-semibold sm:block">{d.long.slice(0, 3)}{now && i === 0 ? ", today" : ""}</span><span className="font-display text-xl font-extrabold tabular-nums sm:mt-1 sm:block sm:text-3xl">{d.date || "\u00a0"}</span></>;
        const box = "flex items-center gap-4 rounded-2xl px-4 py-3 sm:block sm:h-full sm:min-h-[190px] sm:px-3 sm:py-4";
        if (!dept) return <li key={d.long}><div className={`${box} bg-white/6 text-white/70`}>{when}<span className="ml-auto sm:mt-9 sm:block">Closed</span></div></li>;
        const I = dept === "eye" ? Eye : Tooth;
        return (
          <li key={d.long}>
            <Link prefetch={false} href={`/appointment?for=${dept}${d.iso && `&date=${d.iso}`}`} className={`${box} transition-transform hover:-translate-y-1 ${dept === "eye" ? "bg-cobalt" : "bg-coral"}`}>
              {when}
              <span className="ml-auto flex items-center gap-2 font-semibold sm:mt-5 sm:block"><I className="size-6 sm:mb-1.5" />{clinics[dept].label}</span>
              <span className="sr-only">, book this day</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
