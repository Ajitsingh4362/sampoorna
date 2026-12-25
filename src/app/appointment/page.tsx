import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingForm } from "@/components/BookingForm";
import { clinics, hospital } from "@/content/hospital";

export const metadata: Metadata = {
  title: "Book an appointment",
  description: "Choose the eye or dental clinic, pick a day and send your appointment request to Sampoorna Hospital, Paliganj on WhatsApp.",
  alternates: { canonical: "/appointment" },
};

export default function Appointment() {
  return (
    <div className="wrap grid gap-12 pt-12 pb-20 lg:grid-cols-[1.7fr_1fr] lg:gap-20 lg:pt-20">
      <div>
        <h1 className="h1 mb-10">Book an appointment</h1>
        <Suspense fallback={<div className="min-h-[900px]" />}><BookingForm /></Suspense>
      </div>
      <aside className="self-start rounded-2xl bg-mist p-7 lg:sticky lg:top-28">
        <h2 className="text-2xl font-extrabold tracking-tight">Bring with you</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-cobalt">
          <li>Old prescriptions and reports, if any</li>
          <li>The glasses you use now</li>
          <li>Names of the medicines you take daily</li>
          <li>Latest sugar and BP readings, if you have either</li>
          <li>For an eye check, someone to take you home</li>
        </ul>
        <h2 className="mt-8 text-2xl font-extrabold tracking-tight">Clinic timings</h2>
        {Object.values(clinics).map((c) => (
          <p key={c.label} className="mt-3"><span className="font-semibold">{c.label}</span><br />{c.daysText}, {hospital.hours}</p>
        ))}
      </aside>
    </div>
  );
}
