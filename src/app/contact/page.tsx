import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, Phone, Pin, WhatsApp } from "@/components/icons";
import { clinics, hospital } from "@/content/hospital";
import { showPhone, tel, waHello } from "@/content/links";

export const metadata: Metadata = {
  title: "Contact and address",
  description: "Sampoorna Eye and Dental Hospital, 2nd Floor, Shri Bala Ji Seva Sadan, Bandar Bagicha, opposite Pollution Testing Centre, Paliganj, Patna 801110. Call 7903742347 or 9163426891.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  const a = hospital.address;
  return (
    <>
      <section className="on-dark bg-cobalt text-white">
        <div className="wrap py-12 lg:py-20">
          <h1 className="h1">Call, message or visit</h1>
          <div className="mt-8 grid gap-x-14 sm:grid-cols-2">
            {hospital.phones.map((n) => (
              <a key={n} href={tel(n)} className="flex items-center gap-4 border-t border-white/30 py-6 font-display text-[clamp(2rem,1.2rem+3.4vw,3.75rem)] leading-none font-extrabold tracking-[-0.035em] tabular-nums hover:underline">
                <Phone className="size-8 shrink-0 lg:size-10" />{showPhone(n)}
              </a>
            ))}
          </div>
          <a href={waHello} target="_blank" rel="noopener" className="btn btn-white mt-3"><WhatsApp /> Message on WhatsApp</a>
        </div>
      </section>
      <section className="wrap grid gap-12 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24">
        <div>
          <h2 className="h2">How to reach</h2>
          <address className="mt-5 text-lg not-italic">{a.line1}<br />{a.line2}<br />{a.line3}</address>
          <ul className="mt-6 border-t border-line">
            {["On the Patna Arwal main road", "Look for the Pollution Testing Centre, we are opposite", "Shri Bala Ji Seva Sadan building, 2nd floor"].map((t) => <li key={t} className="border-b border-line py-3 font-medium">{t}</li>)}
          </ul>
          <a href={hospital.mapsUrl} target="_blank" rel="noopener" className="btn btn-blue mt-7"><Pin /> Open in Google Maps</a>
        </div>
        <div>
          <h2 className="h2">Clinic timings</h2>
          <div className="mt-6 overflow-hidden rounded-2xl">
            {Object.values(clinics).map((c, i) => (
              <div key={c.label} className={`p-7 ${i ? "bg-blush" : "bg-mist"}`}>
                <h3 className={`text-2xl font-extrabold tracking-tight ${i ? "text-coral" : "text-cobalt"}`}>{c.label}</h3>
                <p className="mt-1 text-lg font-semibold">{c.daysText}</p>
                <p>{hospital.hours}, {c.doctor}</p>
              </div>
            ))}
          </div>
          <Link href="/appointment" className="btn btn-line mt-7">Book appointment <Arrow /></Link>
        </div>
      </section>
    </>
  );
}
