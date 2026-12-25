"use client";
import { useState } from "react";
import type { Dept, Service } from "@/content/hospital";
import { EyeDiagram, ToothDiagram } from "./Diagrams";

/** Pick a treatment and the diagram shows the part it is for. */
export function Explainer({ dept, services }: { dept: Dept; services: Service[] }) {
  const [open, setOpen] = useState(0);
  const Diagram = dept === "eye" ? EyeDiagram : ToothDiagram;
  const tone = dept === "eye" ? "bg-mist" : "bg-blush";
  const text = dept === "eye" ? "text-cobalt" : "text-coral";
  return (
    <div className="grid lg:grid-cols-2 lg:gap-14">
      <div className={`sticky top-[73px] z-10 -mx-5 self-start overflow-hidden lg:top-28 lg:mx-0 lg:rounded-2xl ${tone}`}>
        <div className="mx-auto h-[232px] p-3 lg:h-auto lg:p-8"><Diagram active={services[open].part} /></div>
      </div>
      <ul className="border-t border-line">
        {services.map((s, i) => (
          <li key={s.title} className={`border-b border-line ${open === i ? "open" : ""}`}>
            <h3>
              <button type="button" aria-expanded={open === i} aria-controls={`s${i}`} onClick={() => setOpen(i)}
                className={`flex w-full items-center justify-between gap-4 py-5 text-left font-display text-[1.3125rem] leading-snug font-bold ${open === i ? text : "hover:underline"}`}>
                {s.title}
                <svg viewBox="0 0 24 24" className={`size-6 shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
              </button>
            </h3>
            <div id={`s${i}`} className="fold"><div>
              <p className="text-ink-soft">{s.text}</p>
              <p className="mt-3 pb-6 font-medium">{s.signs}</p>
            </div></div>
          </li>
        ))}
      </ul>
    </div>
  );
}
