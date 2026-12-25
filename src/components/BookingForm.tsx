"use client";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { clinics, dentalServices, eyeServices, hospital, type Dept } from "@/content/hospital";
import { clinicDates } from "@/content/dates";
import { showPhone, tel, wa } from "@/content/links";
import { useNow } from "./useNow";
import { Phone, WhatsApp } from "./icons";

const times = ["11 AM to 1 PM", "1 PM to 3 PM", "3 PM to 5 PM"];
const field = "mt-2 block w-full rounded-xl border-2 border-line bg-white px-4 py-3 text-[1.0625rem] focus:border-cobalt focus:outline-none aria-[invalid=true]:border-coral";

function Choice({ name, value, checked, onPick, children }: { name: string; value: string; checked: boolean; onPick: () => void; children: React.ReactNode }) {
  return (
    <label className="flex min-h-12 cursor-pointer flex-col justify-center rounded-xl border-2 border-line px-4 py-3 has-checked:border-cobalt has-checked:bg-mist has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-cobalt">
      <input type="radio" name={name} value={value} checked={checked} onChange={onPick} className="sr-only" />
      {children}
    </label>
  );
}

export function BookingForm() {
  const params = useSearchParams();
  const now = useNow();
  const [dept, setDept] = useState<Dept>(params.get("for") === "dental" ? "dental" : "eye");
  const [picked, setPicked] = useState(params.get("date") ?? "");
  const [time, setTime] = useState(times[0]);
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [sent, setSent] = useState("");

  const dates = now ? clinicDates(dept, now, 6) : [];
  const day = dates.find((d) => d.iso === picked) ?? dates[0];
  const services = dept === "eye" ? eyeServices : dentalServices;

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name")).trim();
    const phone = String(data.get("phone")).replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
    const next = {
      name: name ? undefined : "Write the patient's name.",
      phone: /^[6-9]\d{9}$/.test(phone) ? undefined : "Write a 10 digit mobile number.",
    };
    setErrors(next);
    const bad = next.name ? "name" : next.phone ? "phone" : null;
    if (bad || !day) {
      if (bad) (form.elements.namedItem(bad) as HTMLInputElement).focus();
      return;
    }
    const note = String(data.get("note")).trim();
    const url = wa([
      `Appointment request: ${hospital.name}`,
      `Department: ${clinics[dept].label} (${clinics[dept].doctor})`,
      `Day: ${day.long}, ${day.date} ${day.month} ${day.iso.slice(0, 4)}`,
      `Time: ${time}`,
      `For: ${data.get("service")}`,
      `Patient: ${name}`,
      `Mobile: ${phone}`,
      note && `Note: ${note}`,
    ].filter(Boolean).join("\n"));
    setSent(url);
    window.open(url, "_blank", "noopener");
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-9">
      <fieldset>
        <legend className="font-display text-xl font-bold">Which doctor do you need?</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {(Object.keys(clinics) as Dept[]).map((k) => (
            <Choice key={k} name="dept" value={k} checked={dept === k} onPick={() => setDept(k)}>
              <span className="font-semibold">{clinics[k].label}</span>
              <span className="text-ink-soft">{clinics[k].doctor}</span>
            </Choice>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="font-display text-xl font-bold">Choose a day</legend>
        <p className="mt-1 text-ink-soft">{clinics[dept].label} is open on {clinics[dept].daysText}.</p>
        <div className="mt-3 grid min-h-[168px] grid-cols-3 gap-3 sm:grid-cols-6 sm:min-h-[92px]">
          {dates.map((d) => (
            <Choice key={d.iso} name="date" value={d.iso} checked={day?.iso === d.iso} onPick={() => setPicked(d.iso)}>
              <span className="text-[0.9375rem] text-ink-soft">{d.short}</span>
              <span className="font-display text-lg leading-tight font-bold whitespace-nowrap">{d.date} {d.month}</span>
            </Choice>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="font-display text-xl font-bold">Time that suits you</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {times.map((t) => <Choice key={t} name="time" value={t} checked={time === t} onPick={() => setTime(t)}><span className="font-semibold">{t}</span></Choice>)}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block font-semibold">Patient name
          <input name="name" id="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby="name-e" />
          <span id="name-e" role="alert" className="mt-1 block font-medium text-coral">{errors.name}</span>
        </label>
        <label className="block font-semibold">Mobile number
          <input name="phone" id="phone" type="tel" inputMode="tel" autoComplete="tel" className={field} aria-invalid={!!errors.phone} aria-describedby="phone-e" />
          <span id="phone-e" role="alert" className="mt-1 block font-medium text-coral">{errors.phone}</span>
        </label>
        <label className="block font-semibold sm:col-span-2">Treatment
          <select name="service" id="service" key={dept} className={field}>
            <option>Not sure, doctor will advise</option>
            {services.map((s) => <option key={s.title}>{s.title}</option>)}
          </select>
        </label>
        <label className="block font-semibold sm:col-span-2">Anything the doctor should know? (optional)
          <textarea name="note" id="note" rows={3} className={field} />
        </label>
      </div>

      <div>
        <div className="flex flex-wrap gap-3">
          <button type="submit" className="btn btn-blue w-full sm:w-auto"><WhatsApp /> Send request on WhatsApp</button>
          <a href={tel(hospital.phones[0])} className="btn btn-line w-full sm:w-auto"><Phone /> Call {showPhone(hospital.phones[0])}</a>
        </div>
        <p className="mt-4 text-ink-soft" role="status">
          {sent
            ? <>WhatsApp should be open with your request filled in. Press send there. <a href={sent} target="_blank" rel="noopener" className="font-semibold text-cobalt underline">Open WhatsApp again</a></>
            : "This opens WhatsApp with your details filled in. The appointment is fixed once the hospital replies."}
        </p>
      </div>
    </form>
  );
}
