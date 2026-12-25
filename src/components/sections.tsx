import Image from "next/image";
import Link from "next/link";
import { clinics, doctors, hospital, type Dept } from "@/content/hospital";
import { showPhone, tel } from "@/content/links";
import { Arrow, Calendar, Check, Clock, Phone, Pin } from "./icons";
import { WeekBoard } from "./WeekBoard";

type Doctor = (typeof doctors)[number];

/** Photo or, until one arrives, the tooth picture on the department colour. */
export function DoctorPicture({ d, preload, className = "" }: { d: Doctor; preload?: boolean; className?: string }) {
  if (d.photo) {
    return (
      <div className={`relative overflow-hidden bg-[#eaf3fb] ${className}`}>
        <Image src={d.photo} alt={d.name} fill preload={preload} sizes="(min-width: 1024px) 480px, 100vw" className="object-cover object-[50%_0%]" />
      </div>
    );
  }
  return (
    <div className={`relative overflow-hidden bg-linear-to-br from-[#f2604f] to-[#b92c1e] ${className}`}>
      <span className="absolute top-1/2 left-1/2 aspect-square h-[82%] -translate-1/2 rounded-full bg-white/12" />
      <Image src="/images/tooth.webp" alt="" width={623} height={841} sizes="280px" className="absolute top-1/2 left-1/2 h-[62%] w-auto max-w-none -translate-1/2 drop-shadow-[0_24px_24px_rgb(70_8_0/.35)]" />
    </div>
  );
}

/** Rounded picture header used on every inner page. */
export function PageHero({ title, text, image, position = "object-center", children }: { title: string; text: string; image: string; position?: string; children?: React.ReactNode }) {
  return (
    <section className="stage on-dark -mt-[56px] lg:-mt-[52px]">
      <Image src={image} alt="" fill preload sizes="100vw" className={`-z-10 object-cover ${position}`} />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/75 to-ink/25 lg:bg-linear-to-r lg:from-ink lg:via-ink/75 lg:via-45% lg:to-ink/5" />
      <div className="mx-auto flex max-w-[1280px] flex-col justify-end px-5 pt-[210px] pb-10 lg:min-h-[600px] lg:pb-16 xl:px-0">
        <h1 className="h1 max-w-[46rem]">{title}</h1>
        <p className="mt-5 max-w-[36rem] text-lg text-white/90">{text}</p>
        {children && <div className="mt-7">{children}</div>}
      </div>
    </section>
  );
}

export function DeptActions({ dept }: { dept: Dept }) {
  const c = clinics[dept];
  return (
    <>
      <div className="flex flex-wrap gap-2">
        <span className="chip"><Calendar />{c.daysText}</span>
        <span className="chip"><Clock />{hospital.hours}</span>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href={`/appointment?for=${dept}`} className="btn btn-white w-full sm:w-auto">Book with {c.doctor} <Arrow /></Link>
        <a href={tel(hospital.phones[0])} className="btn btn-glass w-full sm:w-auto"><Phone /> {showPhone(hospital.phones[0])}</a>
      </div>
    </>
  );
}

export function DoctorCards({ full }: { full?: boolean }) {
  return (
    <div className={`grid gap-6 ${full ? "" : "lg:grid-cols-2"}`}>
      {doctors.map((d, i) => (
        <article key={d.name} className={`card rise grid overflow-hidden ${full ? "lg:grid-cols-[440px_1fr]" : "sm:grid-cols-[46%_1fr]"}`}>
          <DoctorPicture d={d} preload={full && i === 0} className={full ? "min-h-[340px] lg:min-h-[470px]" : "min-h-[320px] sm:min-h-[430px]"} />
          <div className={`flex flex-col p-6 ${full ? "lg:p-12" : "lg:p-8"}`}>
            <h3 className={`font-extrabold tracking-[-0.03em] ${full ? "text-4xl lg:text-5xl" : "text-3xl"}`}>{d.name}</h3>
            <p className={`mt-2 text-lg font-semibold ${d.dept === "eye" ? "text-cobalt" : "text-coral"}`}>{d.role}</p>
            <div className={full ? "mt-6 grid gap-8 md:grid-cols-2" : "mt-5"}>
              <ul className="space-y-2">
                {d.qualifications.map((q) => <li key={q} className="flex gap-2.5"><Check className={`mt-1 size-5 shrink-0 ${d.dept === "eye" ? "text-cobalt" : "text-coral"}`} />{q}</li>)}
              </ul>
              {full && <ul className="flex flex-wrap content-start gap-2">{d.sees.map((q) => <li key={q} className={`rounded-full px-4 py-2 text-[0.9375rem] font-medium ${d.dept === "eye" ? "bg-mist" : "bg-blush"}`}>{q}</li>)}</ul>}
            </div>
            <p className="mt-auto pt-7 text-ink-soft"><span className="font-semibold text-ink">{clinics[d.dept].daysText}</span><br />{hospital.hours}</p>
            <Link href={`/appointment?for=${d.dept}`} className={`btn mt-5 self-start ${d.dept === "eye" ? "btn-blue" : "btn-red"}`}>Book appointment <Arrow /></Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export function Faqs({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="space-y-3">
      {items.map((f) => (
        <details key={f.q} className="card group rounded-2xl">
          <summary className="flex items-center justify-between gap-4 rounded-2xl p-5 font-display text-xl font-bold sm:px-7">
            {f.q}
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-mist text-cobalt transition-transform group-open:rotate-45"><svg viewBox="0 0 24 24" className="size-5" stroke="currentColor" strokeWidth="2.400" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg></span>
          </summary>
          <p className="max-w-[44rem] px-5 pb-6 text-ink-soft sm:px-7">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Week, address and phone in one dark block, above the footer on most pages. */
export function VisitBand() {
  const a = hospital.address;
  return (
    <section className="stage later on-dark bg-linear-to-br from-night to-ink">
      <div className="mx-auto max-w-[1280px] px-5 py-14 lg:py-20 xl:px-0">
        <h2 className="h2 max-w-2xl">Who is at the hospital this week</h2>
        <div className="mt-8"><WeekBoard /></div>
        <div className="mt-12 grid gap-10 border-t border-white/15 pt-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h3 className="text-2xl font-extrabold tracking-tight">Find us in Paliganj</h3>
            <p className="mt-3 max-w-[34rem] text-lg text-white/85">{a.line1}. {a.line2}. {a.line3}.</p>
            <a href={hospital.mapsUrl} target="_blank" rel="noopener" className="btn btn-white mt-6"><Pin /> Get directions</a>
          </div>
          <div>
            <h3 className="text-2xl font-extrabold tracking-tight">Call us</h3>
            {hospital.phones.map((n) => (
              <a key={n} href={tel(n)} className="mt-2 flex w-fit items-center gap-3 font-display text-[clamp(1.875rem,1.4rem+1.8vw,2.75rem)] leading-tight font-extrabold tracking-[-0.03em] tabular-nums hover:text-gold"><Phone className="size-7" />{showPhone(n)}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
