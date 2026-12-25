import type { Metadata } from "next";
import { Compare } from "@/components/Compare";
import { Explainer } from "@/components/Explainer";
import { DeptActions, Faqs, PageHero, VisitBand } from "@/components/sections";
import { dentalFaqs, dentalServices } from "@/content/hospital";

export const metadata: Metadata = {
  title: "Dental care: root canal, implants, scaling and fillings",
  description: "Dentist in Paliganj, Patna. Root canal, scaling, fillings, extraction, implants, bridges and cosmetic dentistry. Dr. Sushmita Suman, Tuesday, Thursday and Saturday, 11 AM to 5 PM.",
  alternates: { canonical: "/dental-care" },
};

export default function DentalCare() {
  return (
    <>
      <PageHero image="/images/dental-chair.webp" position="object-[80%_45%]" title="Dental care that tries to save the tooth first" text="From a simple cleaning to a new tooth on an implant. Come early: a small hole today needs a filling, the same hole later needs a root canal.">
        <DeptActions dept="dental" />
      </PageHero>
      <section id="treatments" className="wrap sec">
        <h2 className="h2 mb-9 max-w-3xl">Tap a treatment to see where it works</h2>
        <Explainer dept="dental" services={dentalServices} />
      </section>
      <section className="wrap">
        <div className="card grid items-center gap-6 p-3 lg:grid-cols-[1fr_1.4fr]">
          <div className="p-4 pt-6 lg:p-10">
            <h2 className="h2">What scaling takes away</h2>
            <p className="mt-4 text-lg text-ink-soft">Tartar collects where the tooth meets the gum and turns gums red and sore. Once it is gone, brushing twice a day keeps the gum line clean for longer.</p>
            <p className="mt-4 text-[0.9375rem] text-ink-soft">Computer drawing, not a patient photo. Results differ.</p>
          </div>
          <Compare className="aspect-[4/3] rounded-[1.25rem] lg:aspect-[8/5]" before="/images/smile-stained.webp" after="/images/smile-clean.webp" beforeLabel="With tartar" afterLabel="After cleaning"
            alt="Clean white teeth with healthy gums" label="Compare teeth with tartar and after cleaning" />
        </div>
      </section>
      <section className="wrap sec grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-14">
        <h2 className="h2">Questions patients ask</h2>
        <Faqs items={dentalFaqs} />
      </section>
      <VisitBand />
    </>
  );
}
