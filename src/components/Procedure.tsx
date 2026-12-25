"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Arrow, Eye, Tooth } from "./icons";
import { CataractArt, RootCanalArt } from "./ProcedureArt";

const all = {
  cataract: {
    tab: "Cataract", href: "/treatments/cataract-surgery", Art: CataractArt, Icon: Eye,
    steps: [["The lens turns cloudy", "Light scatters instead of focusing, so everything looks hazy."], ["A tiny opening", "The eye is numbed and a very small opening is made at the edge."], ["The cloudy lens comes out", "Ultrasound breaks it into pieces, which are gently drawn out."], ["A clear lens goes in", "An artificial lens takes its place and light can focus again."]],
  },
  root: {
    tab: "Root canal", href: "/treatments/root-canal", Art: RootCanalArt, Icon: Tooth,
    steps: [["Decay reaches the nerve", "Germs infect the pulp inside the tooth. This is what hurts at night."], ["A small opening", "The tooth is numbed and opened from the top."], ["The canals are cleaned", "The infected pulp is removed with fine files, down to the root tips."], ["Sealed and covered", "The canals are filled, and a crown protects the tooth."]],
  },
} as const;
type Kind = keyof typeof all;

/** Plays through a treatment while it is on screen, until the visitor picks a step. */
export function Procedure({ only }: { only?: Kind }) {
  const [kind, setKind] = useState<Kind>(only ?? "cataract");
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);
  const box = useRef<HTMLDivElement>(null);
  const { steps, Art, href } = all[kind];

  useEffect(() => {
    if (!auto || !box.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(timer);
      if (e.isIntersecting) timer = setInterval(() => setStep((s) => (s + 1) % 4), 3600);
    }, { threshold: 0.35 });
    io.observe(box.current);
    return () => { io.disconnect(); clearInterval(timer); };
  }, [auto, kind]);

  return (
    <div ref={box}>
      {!only && (
        <div className="mb-8 inline-flex rounded-full bg-white/10 p-1.5">
          {(Object.keys(all) as Kind[]).map((k) => {
            const I = all[k].Icon;
            return <button key={k} type="button" aria-pressed={kind === k} onClick={() => { setKind(k); setStep(0); setAuto(true); }}
              className={`flex min-h-12 items-center gap-2 rounded-full px-5 whitespace-nowrap font-semibold transition-colors sm:px-6 ${kind === k ? "bg-white text-ink" : "hover:bg-white/10"}`}><I />{all[k].tab}</button>;
          })}
        </div>
      )}
      <div className="grid items-center gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div className="mx-auto w-full max-w-[680px]"><Art step={step} /></div>
        <div>
          <ol className="min-h-[24rem] sm:min-h-0">
            {steps.map(([t, d], i) => (
              <li key={t} className="border-t border-white/15 last:border-b">
                <button type="button" aria-current={step === i ? "step" : undefined} onClick={() => { setStep(i); setAuto(false); }} className={`relative flex w-full gap-5 py-4 text-left sm:py-5 transition-opacity duration-500 ${step === i ? "" : "opacity-65 hover:opacity-100"}`}>
                  <span className={`font-display text-2xl leading-tight font-extrabold tabular-nums transition-colors ${step === i ? "text-gold" : ""}`}>{i + 1}</span>
                  <span>
                    <span className="block font-display text-xl leading-tight font-bold sm:text-2xl">{t}</span>
                    <span className={`mt-1.5 text-white/85 sm:block ${step === i ? "block" : "hidden"}`}>{d}</span>
                  </span>
                  {step === i && <span key={`${kind}${i}`} className={`absolute -top-px left-0 h-0.5 bg-gold ${auto ? "progress" : "w-full"}`} />}
                </button>
              </li>
            ))}
          </ol>
          {!only && <Link href={href} className="btn btn-white mt-8">Read about {kind === "cataract" ? "cataract surgery" : "root canal"} <Arrow /></Link>}
        </div>
      </div>
      <p className="mt-8 text-[0.9375rem] text-white/70">Simplified drawing. The doctor decides the method after examining you.</p>
    </div>
  );
}
