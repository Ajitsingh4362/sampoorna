"use client";
import Link from "next/link";
import { useState } from "react";
import { checkPatient, requestLink } from "@/content/booking";
import { clinicDates } from "@/content/dates";
import { clinics, type Dept } from "@/content/hospital";
import { Eye, Tooth, WhatsApp } from "./icons";
import { useNow } from "./useNow";

const field = "h-13 w-full rounded-xl bg-white px-4 text-ink placeholder:text-ink-soft focus:outline-3 focus:outline-gold aria-[invalid=true]:outline-3 aria-[invalid=true]:outline-coral";

export function QuickBook({ dept, onDept }: { dept: Dept; onDept: (d: Dept) => void }) {
  const now = useNow();
  const [picked, setPicked] = useState("");
  const [error, setError] = useState<{ name?: string; phone?: string }>({});
  const [sent, setSent] = useState("");
  const dates = now ? clinicDates(dept, now, 3) : [];
  const day = dates.find((d) => d.iso === picked) ?? dates[0];

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name")), phone = String(data.get("phone"));
    const bad = checkPatient(name, phone);
    setError(bad);
    const first = bad.name ? "name" : bad.phone ? "phone" : null;
    if (first) return (form.elements.namedItem(first) as HTMLInputElement).focus();
    if (!day) return;
    const url = requestLink({ dept, day, name, phone });
    setSent(url);
    window.open(url, "_blank", "noopener");
  }

  return (
    <form onSubmit={submit} noValidate className="glass p-5 sm:p-6" aria-label="Quick appointment">
      <h2 className="text-2xl font-extrabold tracking-tight">Book your visit</h2>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {([["eye", Eye], ["dental", Tooth]] as const).map(([k, I]) => (
          <button key={k} type="button" aria-pressed={dept === k} onClick={() => onDept(k)}
            className={`flex h-12 items-center justify-center gap-2 rounded-xl font-semibold transition-colors ${dept === k ? (k === "eye" ? "bg-cobalt" : "bg-coral") : "bg-white/12 hover:bg-white/20"}`}>
            <I /> {k === "eye" ? "Eye" : "Dental"}
          </button>
        ))}
      </div>
      <div className="mt-2 grid min-h-[66px] grid-cols-3 gap-2">
        {dates.map((d) => (
          <button key={d.iso} type="button" aria-pressed={day?.iso === d.iso} onClick={() => setPicked(d.iso)}
            className={`rounded-xl px-2 py-2 leading-tight transition-colors ${day?.iso === d.iso ? "bg-gold text-ink" : "bg-white/12 hover:bg-white/20"}`}>
            <span className="block text-[0.9375rem]">{d.short}</span>
            <span className="block font-display text-lg font-bold">{d.date} {d.month}</span>
          </button>
        ))}
      </div>
      <input name="name" aria-label="Patient name" placeholder="Patient name" autoComplete="name" aria-invalid={!!error.name} className={`${field} mt-3`} />
      <input name="phone" type="tel" inputMode="tel" aria-label="Mobile number" placeholder="Mobile number" autoComplete="tel" aria-invalid={!!error.phone} className={`${field} mt-2`} />
      <p role="alert" className="font-medium text-gold">{error.name ?? error.phone}</p>
      <button type="submit" className="btn btn-white mt-3 w-full"><WhatsApp /> Send on WhatsApp</button>
      <p className="mt-3 text-[0.9375rem] text-white/80" role="status">
        {sent
          ? <>Press send in WhatsApp to finish. <a href={sent} target="_blank" rel="noopener" className="underline">Open it again</a></>
          : <>{clinics[dept].doctor}, 11 AM to 5 PM. <Link href={`/appointment?for=${dept}`} className="underline">More options</Link></>}
      </p>
    </form>
  );
}
