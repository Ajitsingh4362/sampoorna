import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingForm } from "@/components/BookingForm";
import { Check } from "@/components/icons";
import { clinics, hospital } from "@/content/hospital";

export const metadata: Metadata = {
  title: "Book an appointment",
  description: "Choose the eye or dental clinic, pick a day and send your appointment request to Sampoorna Hospital, Paliganj on WhatsApp.",
  alternates: { canonical: "/appointment" },
};

const bring = [
  "Old prescriptions and reports, if any",
  "The glasses you use now",
  "Names of the medicines you take daily",
  "Latest sugar and BP readings, if you have either",
  "For an eye check, someone to take you home",
];

export default function Appointment() {
  return (
    <div className="wrap grid gap-6 pt-14 pb-20 lg:grid-cols-[1.75fr_1fr] lg:pt-20">
      <div className="card p-5 sm:p-10">
        <h1 className="h2 mb-8 lg:text-[3.25rem]">Book an appointment</h1>
        <Suspense fallback={<div className="min-h-[900px]" />}><BookingForm /></Suspense>
      </div>
      <aside className="on-dark self-start rounded-box bg-linear-to-br from-night to-ink p-7 text-white lg:sticky lg:top-[104px] lg:p-9">
        <h2 className="text-2xl font-extrabold tracking-tight">Bring with you</h2>
        <ul className="mt-5 space-y-3">
          {bring.map((t) => <li key={t} className="flex gap-3"><Check className="mt-1 size-5 shrink-0 text-gold" />{t}</li>)}
        </ul>
        <h2 className="mt-9 border-t border-white/15 pt-8 text-2xl font-extrabold tracking-tight">Clinic timings</h2>
        {Object.values(clinics).map((c) => (
          <p key={c.label} className="mt-4 text-white/85"><span className="font-semibold text-gold">{c.label}</span><br />{c.daysText}<br />{hospital.hours}</p>
        ))}
      </aside>
    </div>
  );
}
