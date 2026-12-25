import type { Metadata } from "next";
import { Compare } from "@/components/Compare";
import { Explainer } from "@/components/Explainer";
import { DeptHero, Faqs, VisitBand } from "@/components/sections";
import { eyeFaqs, eyeServices } from "@/content/hospital";

export const metadata: Metadata = {
  title: "Eye care: cataract, glaucoma, retina and glasses",
  description: "Eye specialist in Paliganj, Patna. Cataract surgery by phaco and SICS, glasses, diabetic retina check, glaucoma, dry eye and allergy. Dr. Kundan Kumar, Sundays 11 AM to 5 PM.",
  alternates: { canonical: "/eye-care" },
};

export default function EyeCare() {
  return (
    <>
      <DeptHero dept="eye" title="Eye care, from glasses to cataract surgery" text="One careful check tells you what your eyes need. Often it is only new glasses. When it is more, finding it early protects your sight." />
      <section className="wrap py-16 lg:py-24">
        <h2 className="h2 mb-8 max-w-2xl lg:mb-12">Tap a treatment to see which part of the eye it is for</h2>
        <Explainer dept="eye" services={eyeServices} />
      </section>
      <section className="bg-mist">
        <div className="wrap grid items-center gap-8 py-16 lg:grid-cols-[1fr_1.35fr] lg:gap-14 lg:py-24">
          <div>
            <h2 className="h2">How a cataract changes the view</h2>
            <p className="mt-4 text-lg text-ink-soft">It comes on slowly and does not hurt, so many people blame their glasses or their age. If signboards look like the left side of this picture, get your eyes checked.</p>
          </div>
          <figure>
            <Compare className="aspect-[4/3] rounded-2xl lg:aspect-[8/5]" before="/images/view-cataract.webp" after="/images/view-clear.webp" beforeLabel="With cataract" afterLabel="Clear lens"
              alt="Road to Paliganj through mustard fields, seen clearly" label="Compare the view with a cataract and with a clear lens" />
            <figcaption className="mt-3 text-[0.9375rem] text-ink-soft">Drawn to show the effect. Results differ from eye to eye.</figcaption>
          </figure>
        </div>
      </section>
      <section className="wrap grid gap-8 py-16 lg:grid-cols-[1fr_1.6fr] lg:gap-14 lg:py-24">
        <h2 className="h2">Questions patients ask</h2>
        <Faqs items={eyeFaqs} />
      </section>
      <VisitBand />
    </>
  );
}
