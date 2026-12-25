import Image from "next/image";
import Link from "next/link";
import { ClinicDays } from "@/components/ClinicDays";
import { Compare } from "@/components/Compare";
import { Gaze } from "@/components/Gaze";
import { Arrow, Phone } from "@/components/icons";
import { DoctorPicture, VisitBand } from "@/components/sections";
import { clinics, dentalServices, doctors, eyeServices, hospital } from "@/content/hospital";
import { showPhone, tel } from "@/content/links";

const panel = "on-dark group relative flex h-[330px] flex-col justify-end overflow-hidden p-5 text-white sm:h-[420px] sm:p-7 lg:h-auto";

export default function Home() {
  return (
    <>
      <section className="lg:grid lg:min-h-[min(680px,calc(100vh-72px))] lg:grid-cols-[1.08fr_1fr]">
        <div className="flex flex-col justify-center px-5 py-10 lg:py-16 lg:pr-12 lg:pl-[max(1.25rem,calc((100vw-1240px)/2+1.25rem))]">
          <h1 className="h1 xl:text-[4.75rem]"><span className="focus-in block">See better.</span><span className="block">Smile brighter.</span></h1>
          <p className="mt-5 max-w-[33rem] text-lg text-ink-soft">
            Sampoorna Eye and Dental Hospital brings an eye specialist and a dentist to one address in Paliganj, with modern machines and minimal cost.
          </p>
          <p lang="hi" className="mt-3 text-lg font-medium">आँख और दाँत का इलाज, अब पालीगंज में एक ही जगह।</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/appointment" className="btn btn-blue w-full sm:w-auto">Book appointment <Arrow /></Link>
            <a href={tel(hospital.phones[0])} className="btn btn-line w-full sm:w-auto"><Phone /> {showPhone(hospital.phones[0])}</a>
          </div>
        </div>
        <div className="grid grid-cols-2">
          <Link href="/eye-care" className={`${panel} bg-cobalt`}>
            <Gaze className="absolute top-[-14%] left-[58%] w-[330px] -ml-[165px] sm:w-[480px] sm:-ml-[240px] lg:top-[-4%] lg:w-[540px] lg:-ml-[270px]">
              <Image src="/images/iris.webp" alt="" width={900} height={900} preload sizes="(min-width: 1024px) 540px, (min-width: 640px) 480px, 330px" className="w-full" />
            </Gaze>
            <span className="relative -m-5 bg-linear-to-t from-cobalt from-55% to-cobalt/0 p-5 pt-14 sm:-m-7 sm:p-7 sm:pt-20">
              <span className="flex items-center gap-2 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">Eye care <Arrow className="size-6 transition-transform group-hover:translate-x-1" /></span>
              <span className="mt-1 block">{clinics.eye.daysShort}<br />{hospital.hours}</span>
            </span>
          </Link>
          <Link href="/dental-care" className={`${panel} bg-coral`}>
            <Image src="/images/tooth.webp" alt="" width={623} height={841} preload sizes="(min-width: 1024px) 330px, (min-width: 640px) 290px, 170px"
              className="absolute top-4 left-1/2 w-[142px] max-w-none -translate-x-1/2 transition-transform duration-500 group-hover:-translate-y-2 sm:w-[205px] lg:top-[10%] lg:w-[min(330px,88%)]" />
            <span className="relative">
              <span className="flex items-center gap-2 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">Dental <span className="hidden sm:inline">care</span> <Arrow className="size-6 transition-transform group-hover:translate-x-1" /></span>
              <span className="mt-1 block">{clinics.dental.daysShort}<br />{hospital.hours}</span>
            </span>
          </Link>
        </div>
      </section>

      <section aria-labelledby="days">
        <div className="wrap pt-14 pb-7 lg:pt-20"><h2 id="days" className="h2">Next clinic days</h2></div>
        <ClinicDays />
      </section>

      <section className="wrap grid items-center gap-8 py-16 lg:grid-cols-[1.35fr_1fr] lg:gap-14 lg:py-24">
        <figure>
          <Compare className="aspect-[4/3] rounded-2xl lg:aspect-[8/5]" before="/images/view-cataract.webp" after="/images/view-clear.webp" beforeLabel="With cataract" afterLabel="Clear lens"
            alt="Road to Paliganj through mustard fields, seen clearly" label="Compare the view with a cataract and with a clear lens" />
          <figcaption className="mt-3 text-[0.9375rem] text-ink-soft">Drawn to show the effect. Results differ from eye to eye.</figcaption>
        </figure>
        <div>
          <h2 className="h2">Is the world looking hazy?</h2>
          <p className="mt-4 text-lg text-ink-soft">A cataract dims colours and blurs roads, faces and small print. Drag the picture to see it. Surgery replaces the cloudy lens with a clear one.</p>
          <ul className="mt-6 border-t border-line">
            {eyeServices.slice(1, 5).map((s) => <li key={s.title} className="border-b border-line py-3 font-semibold">{s.title}</li>)}
          </ul>
          <Link href="/eye-care" className="btn btn-blue mt-7">All eye treatments <Arrow /></Link>
        </div>
      </section>

      <section className="bg-blush">
        <div className="wrap grid items-center gap-8 py-16 lg:grid-cols-[1fr_1.35fr] lg:gap-14 lg:py-24">
          <div className="order-2 lg:order-1">
            <h2 className="h2">Yellow teeth? It may be tartar.</h2>
            <p className="mt-4 text-lg text-ink-soft">Brushing cannot remove tartar once it hardens. Scaling lifts it away, and the gums get a chance to heal.</p>
            <ul className="mt-6 border-t border-ink/15">
              {dentalServices.slice(1, 5).map((s) => <li key={s.title} className="border-b border-ink/15 py-3 font-semibold">{s.title}</li>)}
            </ul>
            <Link href="/dental-care" className="btn btn-red mt-7">All dental treatments <Arrow /></Link>
          </div>
          <figure className="order-1 lg:order-2">
            <Compare className="aspect-[4/3] rounded-2xl lg:aspect-[8/5]" before="/images/smile-stained.webp" after="/images/smile-clean.webp" beforeLabel="With tartar" afterLabel="After cleaning"
              alt="Clean white teeth with healthy gums" label="Compare teeth with tartar and after cleaning" />
            <figcaption className="mt-3 text-[0.9375rem] text-ink-soft">Computer drawing, not a patient photo. Results differ.</figcaption>
          </figure>
        </div>
      </section>

      <section className="wrap py-16 lg:py-24">
        <h2 className="h2">The doctors you will meet</h2>
        <div className="mt-9 grid gap-10 sm:grid-cols-2 lg:gap-14">
          {doctors.map((d) => (
            <article key={d.name}>
              <DoctorPicture d={d} />
              <h3 className="mt-6 text-3xl font-extrabold tracking-[-0.03em]">{d.name}</h3>
              <p className={`mt-1 text-lg font-semibold ${d.dept === "eye" ? "text-cobalt" : "text-coral"}`}>{d.role}</p>
              <p className="mt-2 text-ink-soft">{d.qualifications.join(", ")}</p>
              <p className="mt-2 font-medium">{clinics[d.dept].daysText}, {hospital.hours}</p>
            </article>
          ))}
        </div>
        <Link href="/doctors" className="btn btn-line mt-10">More about the doctors <Arrow /></Link>
      </section>

      <VisitBand />
    </>
  );
}
