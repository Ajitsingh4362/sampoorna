import type { Metadata } from "next";
import { Compare } from "@/components/Compare";
import { Explainer } from "@/components/Explainer";
import { DeptHero, Faqs, VisitBand } from "@/components/sections";
import { dentalFaqs, dentalServices } from "@/content/hospital";

export const metadata: Metadata = {
  title: "Dental care: root canal, implants, scaling and fillings",
  description: "Dentist in Paliganj, Patna. Root canal, scaling, fillings, extraction, implants, bridges and cosmetic dentistry. Dr. Sushmita Suman, Tuesday, Thursday and Saturday, 11 AM to 5 PM.",
  alternates: { canonical: "/dental-care" },
};

export default function DentalCare() {
  return (
    <>
      <DeptHero dept="dental" title="Dental care that tries to save the tooth first" text="From a simple cleaning to a new tooth on an implant. Come early: a small hole today needs a filling, the same hole later needs a root canal." />
      <section className="wrap py-16 lg:py-24">
        <h2 className="h2 mb-8 max-w-2xl lg:mb-12">Tap a treatment to see where it works</h2>
        <Explainer dept="dental" services={dentalServices} />
      </section>
      <section className="bg-blush">
        <div className="wrap grid items-center gap-8 py-16 lg:grid-cols-[1fr_1.35fr] lg:gap-14 lg:py-24">
          <div>
            <h2 className="h2">What scaling takes away</h2>
            <p className="mt-4 text-lg text-ink-soft">Tartar collects where the tooth meets the gum and turns gums red and sore. Once it is gone, brushing twice a day keeps the gum line clean for longer.</p>
          </div>
          <figure>
            <Compare className="aspect-[4/3] rounded-2xl lg:aspect-[8/5]" before="/images/smile-stained.webp" after="/images/smile-clean.webp" beforeLabel="With tartar" afterLabel="After cleaning"
              alt="Clean white teeth with healthy gums" label="Compare teeth with tartar and after cleaning" />
            <figcaption className="mt-3 text-[0.9375rem] text-ink-soft">Computer drawing, not a patient photo. Results differ.</figcaption>
          </figure>
        </div>
      </section>
      <section className="wrap grid gap-8 py-16 lg:grid-cols-[1fr_1.6fr] lg:gap-14 lg:py-24">
        <h2 className="h2">Questions patients ask</h2>
        <Faqs items={dentalFaqs} />
      </section>
      <VisitBand />
    </>
  );
}
