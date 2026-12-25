"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "./Logo";

const links = [
  ["Home", "/"],
  ["Eye care", "/eye-care"],
  ["Dental care", "/dental-care"],
  ["Doctors", "/doctors"],
  ["Contact", "/contact"],
] as const;

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-5 z-40 px-5 lg:top-7 lg:px-8" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between gap-4 rounded-full bg-white pr-2.5 pl-5 shadow-card">
        <Link href="/" aria-label="Sampoorna Eye and Dental Hospital, home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined}
              className="rounded-full px-4 py-2.5 font-medium transition-colors hover:bg-page aria-[current=page]:bg-mist aria-[current=page]:text-cobalt">
              {label}
            </Link>
          ))}
          <Link href="/appointment" className="btn btn-blue ml-2 min-h-12 px-6 py-2">Book appointment</Link>
        </nav>
        <button type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}
          className="grid size-12 place-items-center rounded-full bg-mist text-cobalt lg:hidden">
          <svg viewBox="0 0 24 24" className="size-6" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M5 5l14 14M19 5 5 19" /> : <path d="M3 7h18M3 12h18M3 17h18" />}
          </svg>
        </button>
      </div>
      {open && (
        <nav id="menu" aria-label="Main" className="absolute inset-x-3 top-[calc(100%+.5rem)] max-h-[calc(100dvh-100px)] overflow-y-auto rounded-box bg-white shadow-lift lg:hidden">
          <div className="flex flex-col p-3">
            {[...links, ["Book appointment", "/appointment"] as const].map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={path === href ? "page" : undefined}
                className="rounded-2xl px-4 py-3.5 font-display text-xl font-bold aria-[current=page]:bg-mist aria-[current=page]:text-cobalt">
                {label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
