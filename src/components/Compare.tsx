"use client";
import Image from "next/image";
import { useRef } from "react";

type Props = { before: string; after: string; beforeLabel: string; afterLabel: string; alt: string; label: string; className?: string };

/** Drag to compare two pictures. The value goes straight to CSS, so dragging never re-renders. */
export function Compare({ before, after, beforeLabel, afterLabel, alt, label, className = "" }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const tag = "pointer-events-none absolute top-4 rounded-md px-3 py-1.5 text-[0.9375rem] font-semibold";
  const sizes = "(min-width: 1240px) 700px, (min-width: 1024px) 56vw, 100vw";
  return (
    <div ref={box} className={`compare relative isolate select-none overflow-hidden ${className}`}>
      <Image src={after} alt={alt} fill sizes={sizes} className="object-cover" />
      <Image src={before} alt="" fill sizes={sizes} className="top object-cover" />
      <span className={`${tag} left-4 bg-ink text-white`}>{beforeLabel}</span>
      <span className={`${tag} right-4 bg-white text-ink`}>{afterLabel}</span>
      <input type="range" min={0} max={100} defaultValue={50} aria-label={label}
        onInput={(e) => box.current?.style.setProperty("--x", `${e.currentTarget.value}%`)}
        className="absolute inset-0 z-10 h-full w-full opacity-0" />
      <span className="bar pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-white">
        <span className="knob absolute top-1/2 left-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-[0_4px_16px_rgba(14,21,56,.35)]">
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m8 7-5 5 5 5m8-10 5 5-5 5" /></svg>
        </span>
      </span>
    </div>
  );
}
