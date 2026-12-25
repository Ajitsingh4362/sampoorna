"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import type { Dept } from "@/content/hospital";
import { QuickBook } from "./QuickBook";

/** Picking a department in the booking card changes the picture behind it. */
export function HomeHero({ children, stats }: { children: React.ReactNode; stats: React.ReactNode }) {
  const [dept, setDept] = useState<Dept>("eye");
  const [seen, setSeen] = useState(false);
  const root = useRef<HTMLElement>(null);
  const light = (e: React.PointerEvent) => {
    const r = root.current?.getBoundingClientRect();
    if (!r || e.pointerType !== "mouse") return;
    root.current?.style.setProperty("--mx", `${e.clientX - r.left}px`);
    root.current?.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const pic = "object-cover transition-opacity duration-700";
  return (
    <section ref={root} onPointerMove={light} className="stage on-dark -mt-[56px] lg:-mt-[52px]">
      <div className="absolute inset-x-0 top-0 -z-10 h-[430px] overflow-hidden lg:h-full">
        <Image src="/images/hero-eye.webp" alt="" fill preload sizes="100vw" className={`${pic} object-[54%_50%] ${dept === "eye" ? "" : "opacity-0"}`} />
        {seen && <Image src="/images/dental-chair.webp" alt="" fill sizes="100vw" className={`${pic} object-[50%_60%] ${dept === "dental" ? "" : "opacity-0"}`} />}
        <div className="absolute inset-x-0 top-0 -bottom-px bg-linear-to-t from-ink from-4% via-ink/55 to-ink/10 lg:bg-linear-to-r lg:from-ink lg:via-ink/70 lg:via-35% lg:to-ink/10" />
        <div className="absolute inset-x-0 bottom-0 hidden h-1/2 bg-linear-to-t from-ink to-transparent lg:block" />
        <Image src="/images/hero-eye.webp" alt="" fill sizes="100vw" className={`lamp object-cover object-[54%_50%] ${dept === "eye" ? "lit" : ""}`} />
      </div>
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 pt-[230px] pb-9 lg:grid-cols-[1fr_380px] lg:items-end lg:gap-14 lg:pt-[150px] lg:pb-12 xl:px-0">
        <div>{children}</div>
        <QuickBook dept={dept} onDept={(d) => { setDept(d); setSeen(true); }} />
      </div>
      {stats}
    </section>
  );
}
