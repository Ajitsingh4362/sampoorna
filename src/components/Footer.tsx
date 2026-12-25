import Link from "next/link";
import { clinics, hospital } from "@/content/hospital";
import { showPhone, tel, waHello } from "@/content/links";
import { Logo } from "./Logo";
import { Calendar, Phone, WhatsApp } from "./icons";

export function Footer() {
  const a = hospital.address;
  return (
    <footer className="pb-24 lg:pb-0">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-14 xl:px-0 sm:grid-cols-2 lg:grid-cols-[1.4fr_1.3fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-ink-soft">Eye and dental treatment by modern machines, at minimal cost.</p>
        </div>
        <address className="not-italic text-ink-soft">
          <h2 className="mb-2 text-lg font-bold text-ink">Visit</h2>
          {a.line1}<br />{a.line2}<br />{a.line3}
        </address>
        <div className="text-ink-soft">
          <h2 className="mb-2 text-lg font-bold text-ink">Call</h2>
          {hospital.phones.map((n) => <a key={n} href={tel(n)} className="block py-1.5 hover:text-cobalt hover:underline">{showPhone(n)}</a>)}
        </div>
        <nav aria-label="Footer" className="text-ink-soft">
          <h2 className="mb-2 text-lg font-bold text-ink">Pages</h2>
          {[...Object.values(clinics).map((c) => [c.label, c.href]), ["Doctors", "/doctors"], ["Book appointment", "/appointment"], ["Contact", "/contact"]].map(([l, h]) => (
            <Link key={h} href={h} prefetch={false} className="block py-1.5 hover:text-cobalt hover:underline">{l}</Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-[1280px] px-5 py-5 text-[0.9375rem] text-ink-soft xl:px-0">
          {hospital.name}, Paliganj. Information on this website does not replace a doctor&apos;s advice. Some photos are for representation only.
        </p>
      </div>
    </footer>
  );
}

/** Phone only: the three things most visitors come to do. */
export function MobileBar() {
  const item = "flex min-h-13 flex-1 items-center justify-center gap-1.5 rounded-2xl text-[0.9375rem] font-semibold text-white";
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2 bg-white p-2 pb-[max(.5rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgb(10_16_48/.14)] lg:hidden">
      <a href={tel(hospital.phones[0])} className={`${item} bg-coral`}><Phone /> Call</a>
      <a href={waHello} target="_blank" rel="noopener" className={`${item} bg-[#157a3d]`}><WhatsApp /> WhatsApp</a>
      <Link href="/appointment" className={`${item} bg-cobalt`}><Calendar /> Book</Link>
    </div>
  );
}
