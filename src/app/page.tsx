import Image from "next/image";
import Link from "next/link";
import { Compare } from "@/components/Compare";
import { HomeHero } from "@/components/HomeHero";
import { Arrow, Out, Phone, Pin, Tooth } from "@/components/icons";
import { Procedure } from "@/components/Procedure";
import { SymptomIcon } from "@/components/SymptomIcon";
import { DoctorCards, VisitBand } from "@/components/sections";
import { clinics, dentalServices, eyeServices, hospital, symptoms, type Dept } from "@/content/hospital";
import { showPhone, tel } from "@/content/links";

const stats = [
  [`${eyeServices.length + dentalServices.length}`, "eye and dental treatments"],
  ["2", "specialist doctors"],
  ["4 days", "open every week"],
  ["Phaco, SICS", "cataract surgery methods"],
];

const depts: { dept: Dept; image: string; pos: string; tint: string; text: string; list: string[] }[] = [
  { dept: "eye", image: "/images/eye-surgery.webp", pos: "object-[60%_30%]", tint: "from-[#0d1a63] via-[#13248a]/80", text: "From a pair of glasses to cataract surgery.", list: ["Cataract surgery", "Glaucoma", "Retina check", "Glasses"] },
  { dept: "dental", image: "/images/dental-chair.webp", pos: "object-[32%_50%]", tint: "from-[#8c1b0f] via-[#b62c1d]/75", text: "From a simple cleaning to a new tooth.", list: ["Root canal", "Implants", "Scaling", "Fillings"] },
];

const steps = [
  ["Book your day", "Pick eye or dental, choose a date and send it on WhatsApp, or just call."],
  ["Get checked", "The doctor examines you, explains the problem and tells you the treatment and cost."],
  ["Start treatment", "Glasses, medicine, a dental procedure or a surgery date, with clear steps for home care."],
];

export default function Home() {
  return (
    <>
      <HomeHero stats={
        <div className="border-t border-white/15 bg-ink/50">
          <dl className="mx-auto grid max-w-[1280px] grid-cols-2 px-5 lg:grid-cols-4 xl:px-0">
            {stats.map(([n, t], i) => (
              <div key={t} className={`flex flex-col-reverse justify-end py-5 lg:py-7 ${i % 2 ? "border-l border-white/15 pl-5" : ""} ${i > 1 ? "border-t border-white/15 lg:border-t-0" : ""} ${i ? "lg:border-l lg:border-white/15 lg:pl-8" : ""}`}>
                <dt className="text-white/80">{t}</dt>
                <dd className="font-display text-2xl leading-tight font-extrabold tracking-tight text-gold sm:text-3xl">{n}</dd>
              </div>
            ))}
          </dl>
        </div>
      }>
        <span className="chip"><Pin className="size-4 text-gold" /> Paliganj, Patna</span>
        <h1 className="h1 mt-5 lg:text-[clamp(4rem,6.2vw,5.75rem)]"><span className="block">See better.</span><span className="block text-gold">Smile brighter.</span></h1>
        <p className="mt-6 max-w-[33rem] text-lg text-white/90">An eye specialist and a dentist at one address in Paliganj, with modern machines and minimal cost.</p>
        <p lang="hi" className="mt-2 text-lg font-medium">आँख और दाँत का इलाज, अब पालीगंज में एक ही जगह।</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={tel(hospital.phones[0])} className="btn btn-red w-full sm:w-auto"><Phone /> Call {showPhone(hospital.phones[0])}</a>
          <Link href="/doctors" className="btn btn-glass w-full py-2 pl-2 sm:w-auto">
            <span className="flex -space-x-3">
              <Image src="/images/dr-kundan-face.webp" alt="" width={40} height={40} className="size-10 rounded-full border-2 border-white" />
              <span className="grid size-10 place-items-center rounded-full border-2 border-white bg-coral text-white"><Tooth /></span>
            </span>
            Meet the doctors <Arrow />
          </Link>
        </div>
      </HomeHero>

      <section className="wrap sec pb-0">
        <h2 className="h2 text-center">What is troubling you?</h2>
        <p lang="hi" className="mt-2 text-center text-lg text-ink-soft">अपनी तकलीफ़ चुनिए, इलाज जानिए</p>
        <ul className="mt-9 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {symptoms.map((s) => (
              <li key={s.en}>
                <Link prefetch={false} href={`${clinics[s.dept].href}?t=${s.t}#treatments`} className="card lift group flex h-full flex-col rounded-3xl p-4 sm:p-5">
                  <span className={`grid size-13 place-items-center rounded-2xl transition-colors ${s.dept === "eye" ? "bg-mist text-cobalt group-hover:bg-cobalt group-hover:text-white" : "bg-blush text-coral group-hover:bg-coral group-hover:text-white"}`}><SymptomIcon name={s.icon} /></span>
                  <span lang="hi" className="mt-4 text-xl leading-snug font-bold">{s.hi}</span>
                  <span className="mt-1 text-[0.9375rem] leading-snug text-ink-soft">{s.en}</span>
                </Link>
              </li>
          ))}
        </ul>
      </section>

      <section className="wrap sec later">
        <h2 className="h2 max-w-2xl">Two departments under one roof</h2>
        <div className="mt-9 grid gap-5 lg:grid-cols-2">
          {depts.map((d) => (
            <Link key={d.dept} href={clinics[d.dept].href} className="on-dark rise group relative isolate flex min-h-[460px] flex-col justify-end overflow-hidden rounded-[2rem] p-6 text-white shadow-lift sm:p-9 lg:min-h-[540px]">
              <Image src={d.image} alt="" fill sizes="(min-width: 1024px) 620px, 100vw" className={`-z-10 object-cover transition-transform duration-700 group-hover:scale-105 ${d.pos}`} />
              <span className={`absolute inset-0 -z-10 bg-linear-to-t via-34% to-transparent to-78% ${d.tint}`} />
              <span className="absolute top-6 right-6 grid size-14 place-items-center rounded-full bg-white text-ink transition-colors group-hover:bg-gold"><Out className="size-6" /></span>
              <span className="font-display text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">{clinics[d.dept].label}</span>
              <span className="mt-2 text-lg">{d.text}</span>
              <span className="mt-5 flex flex-wrap gap-2">{d.list.map((t) => <span key={t} className="chip">{t}</span>)}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="stage later on-dark mb-16 bg-linear-to-br from-night to-ink lg:mb-24">
        <div className="mx-auto max-w-[1280px] px-5 py-14 lg:py-24 xl:px-0">
          <h2 className="h2 mb-8 max-w-3xl">Watch what the doctor does, step by step</h2>
          <Procedure />
        </div>
      </section>

      <section className="wrap later">
        <h2 className="h2 max-w-3xl">Drag the picture. See what treatment changes.</h2>
        <div className="mt-9 grid gap-5 lg:grid-cols-2">
          <div className="card rise overflow-hidden p-3">
            <Compare className="aspect-[4/3] rounded-[1.25rem]" before="/images/view-cataract.webp" after="/images/view-clear.webp" beforeLabel="With cataract" afterLabel="Clear lens"
              alt="Road to Paliganj through mustard fields, seen clearly" label="Compare the view with a cataract and with a clear lens" />
            <div className="p-4 sm:p-6">
              <h3 className="text-2xl font-extrabold tracking-tight">Is the world looking hazy?</h3>
              <p className="mt-2 text-ink-soft">A cataract dims colours and blurs roads, faces and small print. Surgery replaces the cloudy lens with a clear one.</p>
            </div>
          </div>
          <div className="card rise overflow-hidden p-3">
            <Compare className="aspect-[4/3] rounded-[1.25rem]" before="/images/smile-stained.webp" after="/images/smile-clean.webp" beforeLabel="With tartar" afterLabel="After cleaning"
              alt="Clean white teeth with healthy gums" label="Compare teeth with tartar and after cleaning" />
            <div className="p-4 sm:p-6">
              <h3 className="text-2xl font-extrabold tracking-tight">Yellow teeth? It may be tartar.</h3>
              <p className="mt-2 text-ink-soft">Brushing cannot remove tartar once it hardens. Scaling lifts it away, and the gums get a chance to heal.</p>
            </div>
          </div>
        </div>
        <p className="mt-4 text-[0.9375rem] text-ink-soft">Drawings made to show the effect, not patient photos. Results differ from person to person.</p>
      </section>

      <section className="wrap sec later">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <h2 className="h2">The doctors you will meet</h2>
          <Link href="/doctors" className="btn btn-white shadow-card">About the doctors <Arrow /></Link>
        </div>
        <DoctorCards />
      </section>

      <section className="wrap later pb-16 lg:pb-24">
        <h2 className="h2">Your visit in three steps</h2>
        <ol className="mt-9 grid gap-5 md:grid-cols-3">
          {steps.map(([t, d], i) => (
            <li key={t} className="card rise p-7">
              <span className="grid size-14 place-items-center rounded-full bg-gold font-display text-2xl font-extrabold">{i + 1}</span>
              <h3 className="mt-6 text-2xl font-extrabold tracking-tight">{t}</h3>
              <p className="mt-2 text-ink-soft">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <VisitBand />
    </>
  );
}
