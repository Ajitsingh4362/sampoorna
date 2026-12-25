import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EyeDiagram, ToothDiagram } from "@/components/Diagrams";
import { Procedure } from "@/components/Procedure";
import { Check, Out } from "@/components/icons";
import { DeptActions, PageHero, VisitBand } from "@/components/sections";
import { clinics } from "@/content/hospital";
import { treatments } from "@/content/treatments";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => treatments.map((t) => ({ slug: t.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const t = treatments.find((x) => x.slug === slug);
  if (!t) return {};
  return { title: t.title, description: `${t.title} in Paliganj, Patna. ${t.text}`.slice(0, 158), alternates: { canonical: `/treatments/${slug}` } };
}

export default async function TreatmentPage({ params }: Props) {
  const { slug } = await params;
  const t = treatments.find((x) => x.slug === slug);
  if (!t) notFound();
  const eye = t.dept === "eye";
  const Diagram = eye ? EyeDiagram : ToothDiagram;
  const tone = eye ? "text-cobalt" : "text-coral";
  const film = slug === "cataract-surgery" ? "cataract" : slug === "root-canal" ? "root" : null;
  return (
    <>
      <PageHero image={eye ? "/images/eye-surgery.webp" : "/images/dental-chair.webp"} position={eye ? "object-[70%_25%]" : "object-[80%_45%]"} title={t.title} text={t.text}>
        <DeptActions dept={t.dept} />
      </PageHero>

      <section className="wrap sec grid gap-6 lg:grid-cols-2 lg:gap-14">
        <div className="self-start lg:sticky lg:top-[120px]">
          <div className={`overflow-hidden rounded-box p-6 lg:p-10 ${eye ? "bg-mist" : "bg-blush"}`}><Diagram active={t.part} /></div>
          <p className={`mt-5 text-xl leading-snug font-semibold ${tone}`}>{t.signs}</p>
        </div>
        <div>
          <h2 className="h2">What happens</h2>
          <ol className="mt-8">
            {t.steps.map(([h, d], i) => (
              <li key={h} className="relative flex gap-5 pb-8 last:pb-0">
                {i < t.steps.length - 1 && <span className="absolute top-12 bottom-0 left-6 w-px bg-line" />}
                <span className={`grid size-12 shrink-0 place-items-center rounded-full font-display text-xl font-extrabold text-white ${eye ? "bg-cobalt" : "bg-coral"}`}>{i + 1}</span>
                <div className="pt-2"><h3 className="text-2xl leading-tight font-extrabold tracking-tight">{h}</h3><p className="mt-1.5 text-ink-soft">{d}</p></div>
              </li>
            ))}
          </ol>
          <div className="card mt-10 p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold tracking-tight">Taking care afterwards</h2>
            <ul className="mt-4 space-y-3">{t.care.map((c) => <li key={c} className="flex gap-3"><Check className={`mt-1 size-5 shrink-0 ${tone}`} />{c}</li>)}</ul>
          </div>
        </div>
      </section>

      {film && (
        <section className="stage on-dark bg-linear-to-br from-night to-ink">
          <div className="mx-auto max-w-[1280px] px-5 py-14 lg:py-20 xl:px-0"><h2 className="h2 mb-10">See it step by step</h2><Procedure only={film} /></div>
        </section>
      )}

      <section className="wrap sec">
        <h2 className="h2">More {clinics[t.dept].label.toLowerCase()}</h2>
        <ul className={`mt-8 grid gap-3 sm:grid-cols-2 ${eye ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {treatments.filter((x) => x.dept === t.dept && x.slug !== slug).map((x) => (
            <li key={x.slug}><Link prefetch={false} href={`/treatments/${x.slug}`} className="card lift flex h-full items-center justify-between gap-4 rounded-2xl p-5 font-display text-lg leading-snug font-bold">{x.title}<Out className={`size-5 shrink-0 ${tone}`} /></Link></li>
          ))}
          {eye && <li><Link href="/eye-care" className="lift flex h-full items-center justify-between gap-4 rounded-2xl bg-cobalt p-5 font-display text-lg leading-snug font-bold text-white">All eye care<Out className="size-5 shrink-0" /></Link></li>}
        </ul>
      </section>
      <VisitBand />
    </>
  );
}
