import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/icons";
import { DoctorPicture, VisitBand } from "@/components/sections";
import { clinics, doctors, hospital } from "@/content/hospital";

export const metadata: Metadata = {
  title: "Doctors: Dr. Kundan Kumar and Dr. Sushmita Suman",
  description: "Meet the eye specialist and the dentist at Sampoorna Hospital, Paliganj: Dr. Kundan Kumar (MBBS, DOMS) and Dr. Sushmita Suman (BDS, MDS).",
  alternates: { canonical: "/doctors" },
};

export default function Doctors() {
  return (
    <>
      <div className="wrap pt-12 lg:pt-20"><h1 className="h1 max-w-3xl">One doctor for your eyes, one for your teeth</h1></div>
      {doctors.map((d, i) => (
        <section key={d.name} className={i ? "bg-blush" : ""}>
          <div className="wrap grid items-center gap-8 py-12 lg:grid-cols-[460px_1fr] lg:gap-16 lg:py-20">
            <DoctorPicture d={d} preload={i === 0} />
            <div>
              <h2 className="h2">{d.name}</h2>
              <p className={`mt-2 text-xl font-semibold ${d.dept === "eye" ? "text-cobalt" : "text-coral"}`}>{d.role}</p>
              <dl className="mt-7 grid gap-6 sm:grid-cols-2">
                <div><dt className="font-display text-lg font-bold">Qualifications</dt>{d.qualifications.map((q) => <dd key={q} className="mt-1 text-ink-soft">{q}</dd>)}</div>
                <div><dt className="font-display text-lg font-bold">See this doctor for</dt>{d.sees.map((q) => <dd key={q} className="mt-1 text-ink-soft">{q}</dd>)}</div>
              </dl>
              <p className="mt-7 border-t border-ink/15 pt-5 text-lg font-semibold">{clinics[d.dept].daysText}, {hospital.hours}</p>
              <Link href={`/appointment?for=${d.dept}`} className={`btn mt-5 ${d.dept === "eye" ? "btn-blue" : "btn-red"}`}>Book with {d.name} <Arrow /></Link>
            </div>
          </div>
        </section>
      ))}
      <VisitBand />
    </>
  );
}
