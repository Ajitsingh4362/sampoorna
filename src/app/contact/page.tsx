import type { Metadata } from "next";
import { Phone, Pin, WhatsApp } from "@/components/icons";
import { PageHero, VisitBand } from "@/components/sections";
import { hospital } from "@/content/hospital";
import { showPhone, tel, waHello } from "@/content/links";

export const metadata: Metadata = {
  title: "Contact and address",
  description: "Sampoorna Eye and Dental Hospital, 2nd Floor, Shri Bala Ji Seva Sadan, Bandar Bagicha, opposite Pollution Testing Centre, Paliganj, Patna 801110. Call 7903742347 or 9163426891.",
  alternates: { canonical: "/contact" },
};

const way = ["On the Patna Arwal main road", "Look for the Pollution Testing Centre, we are opposite", "Shri Bala Ji Seva Sadan building, 2nd floor"];

export default function Contact() {
  return (
    <>
      <PageHero image="/images/dental-chair.webp" position="object-[80%_45%]" title="Call, message or visit" text="Ask about a treatment, a date or the way to reach us." />
      <section className="wrap sec grid gap-5 lg:grid-cols-2">
        <div className="card p-6 sm:p-10">
          <h2 className="h2">Talk to us</h2>
          {hospital.phones.map((n) => (
            <a key={n} href={tel(n)} className="mt-4 flex items-center gap-4 rounded-2xl bg-mist p-4 font-display text-[clamp(1.625rem,1.2rem+1.8vw,2.5rem)] leading-none font-extrabold tracking-[-0.03em] tabular-nums transition-colors hover:bg-cobalt hover:text-white">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-cobalt text-white"><Phone /></span>{showPhone(n)}
            </a>
          ))}
          <a href={waHello} target="_blank" rel="noopener" className="btn mt-5 w-full bg-ink text-white hover:bg-night"><WhatsApp /> Message on WhatsApp</a>
        </div>
        <div className="card p-6 sm:p-10">
          <h2 className="h2">How to reach</h2>
          <ol className="mt-6 space-y-5">
            {way.map((t, i) => <li key={t} className="flex items-center gap-4 text-lg font-medium"><span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold font-display text-xl font-extrabold">{i + 1}</span>{t}</li>)}
          </ol>
          <a href={hospital.mapsUrl} target="_blank" rel="noopener" className="btn btn-blue mt-8 w-full"><Pin /> Open in Google Maps</a>
        </div>
      </section>
      <VisitBand />
    </>
  );
}
