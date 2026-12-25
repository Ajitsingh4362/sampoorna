import type { Metadata } from "next";
import { Compare } from "@/components/Compare";
import { Explainer } from "@/components/Explainer";
import { DeptActions, Faqs, PageHero, VisitBand } from "@/components/sections";
import { eyeFaqs, eyeServices } from "@/content/hospital";

export const metadata: Metadata = {
  title: "Eye care: cataract, glaucoma, retina and glasses",
  description: "Eye specialist in Paliganj, Patna. Cataract surgery by phaco and SICS, glasses, diabetic retina check, glaucoma, dry eye and allergy. Dr. Kundan Kumar, Sundays 11 AM to 5 PM.",
  alternates: { canonical: "/eye-care" },
};

export default function EyeCare() {
  return (
    <>
      <PageHero image="/images/eye-surgery.webp" position="object-[70%_25%]" title="Eye care, from glasses to cataract surgery" text="One careful check tells you what your eyes need. Often it is only new glasses. When it is more, finding it early protects your sight.">
        <DeptActions dept="eye" />
      </PageHero>
      <section id="treatments" className="wrap sec">
        <h2 className="h2 mb-9 max-w-3xl">Tap a treatment to see which part of the eye it is for</h2>
        <Explainer dept="eye" services={eyeServices} />
      </section>
      <section className="wrap">
        <div className="card grid items-center gap-6 p-3 lg:grid-cols-[1fr_1.4fr]">
          <div className="p-4 pt-6 lg:p-10">
            <h2 className="h2">How a cataract changes the view</h2>
            <p className="mt-4 text-lg text-ink-soft">It comes on slowly and does not hurt, so many people blame their glasses or their age. If signboards look like the left side of this picture, get your eyes checked.</p>
            <p className="mt-4 text-[0.9375rem] text-ink-soft">Drawn to show the effect. Results differ from eye to eye.</p>
          </div>
          <Compare className="aspect-[4/3] rounded-[1.25rem] lg:aspect-[8/5]" before="/images/view-cataract.webp" after="/images/view-clear.webp" beforeLabel="With cataract" afterLabel="Clear lens"
            alt="Road to Paliganj through mustard fields, seen clearly" label="Compare the view with a cataract and with a clear lens" />
        </div>
      </section>
      <section className="wrap sec grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-14">
        <h2 className="h2">Questions patients ask</h2>
        <Faqs items={eyeFaqs} />
      </section>
      <VisitBand />
    </>
  );
}
