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
    <header className="sticky top-0 z-40 border-b border-line bg-white" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <div className="wrap flex h-[72px] items-center justify-between gap-4">
        <Link href="/" aria-label="Sampoorna Eye and Dental Hospital, home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined}
              className="py-2 font-medium decoration-2 underline-offset-8 hover:underline aria-[current=page]:text-cobalt aria-[current=page]:underline">
              {label}
            </Link>
          ))}
          <Link href="/appointment" className="btn btn-blue min-h-11 px-5 py-2">Book appointment</Link>
        </nav>
        <button type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}
          className="-mr-2 grid size-12 place-items-center lg:hidden">
          <svg viewBox="0 0 24 24" className="size-7" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M5 5l14 14M19 5 5 19" /> : <path d="M3 7h18M3 12h18M3 17h18" />}
          </svg>
        </button>
      </div>
      {open && (
        <nav id="menu" aria-label="Main" className="absolute inset-x-0 top-full h-[calc(100dvh-72px)] overflow-y-auto bg-white lg:hidden">
          <div className="wrap flex flex-col py-4">
            {[...links, ["Book appointment", "/appointment"] as const].map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={path === href ? "page" : undefined}
                className="border-b border-line py-4 font-display text-2xl font-bold aria-[current=page]:text-cobalt">
                {label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
