import Image from "next/image";
import Link from "next/link";
import { clinics, doctors, hospital, type Dept } from "@/content/hospital";
import { showPhone, tel } from "@/content/links";
import { Arrow, Phone, Pin } from "./icons";
import { LogoMark } from "./Logo";

type Doctor = (typeof doctors)[number];

export function DoctorPicture({ d, preload }: { d: Doctor; preload?: boolean }) {
  return (
    <div className={`relative aspect-square overflow-hidden rounded-2xl ${d.dept === "eye" ? "bg-[#e8f2fa]" : "bg-coral"}`}>
      {d.photo
        ? <Image src={d.photo} alt={d.name} fill preload={preload} sizes="(min-width: 1024px) 460px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
        : <Image src="/images/tooth.webp" alt="" width={623} height={841} sizes="320px" className="absolute top-[11%] left-1/2 h-[78%] w-auto -translate-x-1/2" />}
    </div>
  );
}

/** Coloured top of the eye and dental pages. */
export function DeptHero({ dept, title, text }: { dept: Dept; title: string; text: string }) {
  const c = clinics[dept];
  const eye = dept === "eye";
  return (
    <section className={`on-dark relative overflow-hidden text-white ${eye ? "bg-cobalt" : "bg-coral"}`}>
      <div className="wrap relative z-10 grid lg:min-h-[500px] lg:grid-cols-[1.15fr_1fr]">
        <div className="self-center pt-12 pb-6 lg:py-20">
          <h1 className="h1">{title}</h1>
          <p className="mt-5 max-w-[34rem] text-lg">{text}</p>
          <p className="mt-5 font-semibold">{c.doctor}. {c.daysText}, {hospital.hours}.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/appointment?for=${dept}`} className="btn btn-white">Book {eye ? "an eye check" : "a dental visit"} <Arrow /></Link>
            <a href={tel(hospital.phones[0])} className="btn shadow-[inset_0_0_0_2px_#fff] hover:bg-white hover:text-ink"><Phone /> {showPhone(hospital.phones[0])}</a>
          </div>
        </div>
        <div className="relative h-60 lg:h-auto">
          {eye
            ? <Image src="/images/iris.webp" alt="" width={900} height={900} preload sizes="(min-width: 1024px) 720px, 480px" className="absolute top-0 left-1/2 w-[480px] max-w-none -translate-x-1/2 lg:top-1/2 lg:left-8 lg:w-[720px] lg:translate-x-0 lg:-translate-y-1/2" />
            : <Image src="/images/tooth.webp" alt="" width={623} height={841} preload sizes="(min-width: 1024px) 470px, 300px" className="absolute top-0 left-1/2 w-[300px] max-w-none -translate-x-1/2 lg:top-14 lg:w-[470px]" />}
        </div>
      </div>
    </section>
  );
}

export function Faqs({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-line">
      {items.map((f) => (
        <details key={f.q} className="group border-b border-line">
          <summary className="flex items-center justify-between gap-4 py-5 font-display text-xl font-bold hover:underline">
            {f.q}
            <svg viewBox="0 0 24 24" className="size-6 shrink-0 transition-transform group-open:rotate-45" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
          </summary>
          <p className="max-w-[42rem] pb-6 text-ink-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Address and phone, on every page above the footer. */
export function VisitBand() {
  const a = hospital.address;
  return (
    <section className="on-dark relative overflow-hidden bg-cobalt text-white">
      <LogoMark light className="absolute -right-24 -bottom-24 hidden h-[300px] opacity-15 xl:block" />
      <div className="wrap relative grid gap-10 py-16 lg:grid-cols-[1.3fr_1fr] lg:py-20">
        <div>
          <h2 className="h2">Find us in Paliganj</h2>
          <p className="mt-5 max-w-[32rem] text-lg">{a.line1}. {a.line2}. {a.line3}.</p>
          <a href={hospital.mapsUrl} target="_blank" rel="noopener" className="btn btn-white mt-7"><Pin /> Get directions</a>
        </div>
        <div className="self-end">
          <p className="text-lg">Call to book or to ask a question</p>
          {hospital.phones.map((n) => (
            <a key={n} href={tel(n)} className="block w-fit py-1 font-display text-[clamp(2rem,1.5rem+2vw,2.875rem)] leading-tight font-extrabold tracking-[-0.03em] tabular-nums underline-offset-8 hover:underline">{showPhone(n)}</a>
          ))}
        </div>
      </div>
    </section>
  );
}
