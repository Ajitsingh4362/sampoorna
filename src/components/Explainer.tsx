"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import type { Dept, Service } from "@/content/hospital";
import { Arrow } from "./icons";
import { EyeDiagram, ToothDiagram } from "./Diagrams";

type P = { dept: Dept; services: Service[] };

/** Pick a treatment and the diagram shows the part it is for. ?t=2 opens the third one. */
export function Explainer(p: P) {
  return <Suspense fallback={<View {...p} first={0} />}><FromLink {...p} /></Suspense>;
}

function FromLink(p: P) {
  const t = Number(useSearchParams().get("t"));
  const first = p.services[t] ? t : 0;
  return <View key={first} {...p} first={first} />;
}

function View({ dept, services, first }: P & { first: number }) {
  const [open, setOpen] = useState(first);
  const eye = dept === "eye";
  const Diagram = eye ? EyeDiagram : ToothDiagram;
  return (
    <div className="grid gap-4 lg:grid-cols-2 lg:gap-8">
      <div className={`sticky top-[88px] z-10 self-start overflow-hidden rounded-box shadow-card lg:top-[104px] ${eye ? "bg-mist" : "bg-blush"}`}>
        <div className="mx-auto h-[210px] p-3 lg:h-auto lg:p-8"><Diagram active={services[open].part} /></div>
      </div>
      <ul className="space-y-3">
        {services.map((s, i) => (
          <li key={s.title} className={`rounded-2xl transition-colors ${open === i ? `open text-white ${eye ? "bg-cobalt" : "bg-coral"}` : "bg-white shadow-card"}`}>
            <h3>
              <button type="button" aria-expanded={open === i} aria-controls={`s${i}`} onClick={() => setOpen(i)} className="flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-4.5 text-left font-display text-xl leading-snug font-bold sm:px-6">
                {s.title}
                <svg viewBox="0 0 24 24" className={`size-6 shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
              </button>
            </h3>
            <div id={`s${i}`} className="fold"><div className="px-5 sm:px-6">
              <p>{s.text}</p>
              <p className="mt-3 font-semibold">{s.signs}</p>
              <Link prefetch={false} href={`/treatments/${s.slug}`} className="mt-4 mb-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 font-semibold text-ink transition-colors hover:bg-gold">Read more<span className="sr-only"> about {s.title}</span> <Arrow /></Link>
            </div></div>
          </li>
        ))}
      </ul>
    </div>
  );
}
