import Link from "next/link";
import { clinics, hospital } from "@/content/hospital";
import { showPhone, tel, waHello } from "@/content/links";
import { Logo } from "./Logo";
import { Calendar, Phone, WhatsApp } from "./icons";

export function Footer() {
  const a = hospital.address;
  return (
    <footer className="on-dark bg-ink pb-24 text-white lg:pb-0">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1.3fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-white/80">Eye and dental treatment by modern machines, at minimal cost.</p>
        </div>
        <address className="not-italic text-white/80">
          <h2 className="mb-2 text-lg font-bold text-white">Visit</h2>
          {a.line1}<br />{a.line2}<br />{a.line3}
        </address>
        <div className="text-white/80">
          <h2 className="mb-2 text-lg font-bold text-white">Call</h2>
          {hospital.phones.map((n) => <a key={n} href={tel(n)} className="block py-1.5 hover:text-white hover:underline">{showPhone(n)}</a>)}
        </div>
        <nav aria-label="Footer" className="text-white/80">
          <h2 className="mb-2 text-lg font-bold text-white">Pages</h2>
          {[...Object.values(clinics).map((c) => [c.label, c.href]), ["Doctors", "/doctors"], ["Book appointment", "/appointment"], ["Contact", "/contact"]].map(([l, h]) => (
            <Link key={h} href={h} prefetch={false} className="block py-1.5 hover:text-white hover:underline">{l}</Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-white/15">
        <p className="wrap py-5 text-[0.9375rem] text-white/70">
          {hospital.name}, Paliganj. Information on this website does not replace a doctor&apos;s advice.
        </p>
      </div>
    </footer>
  );
}

/** Phone only: the three things most visitors come to do. */
export function MobileBar() {
  const item = "flex min-h-14 flex-1 items-center justify-center gap-2 font-semibold";
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex border-t border-line bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">
      <a href={tel(hospital.phones[0])} className={item}><Phone /> Call</a>
      <a href={waHello} target="_blank" rel="noopener" className={`${item} border-x border-line`}><WhatsApp /> WhatsApp</a>
      <Link href="/appointment" className={`${item} bg-cobalt text-white`}><Calendar /> Book</Link>
    </div>
  );
}
