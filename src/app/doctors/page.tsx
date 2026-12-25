import type { Metadata } from "next";
import { DoctorCards, PageHero, VisitBand } from "@/components/sections";

export const metadata: Metadata = {
  title: "Doctors: Dr. Kundan Kumar and Dr. Sushmita Suman",
  description: "Meet the eye specialist and the dentist at Sampoorna Hospital, Paliganj: Dr. Kundan Kumar (MBBS, DOMS) and Dr. Sushmita Suman (BDS, MDS).",
  alternates: { canonical: "/doctors" },
};

export default function Doctors() {
  return (
    <>
      <PageHero image="/images/hero-eye.webp" position="object-[54%_50%]" title="One doctor for your eyes, one for your teeth" text="Both sit at the same address in Paliganj, so a family can get its eyes and teeth looked after in one place." />
      <section className="wrap sec"><DoctorCards full /></section>
      <VisitBand />
    </>
  );
}
