import type { SymptomIcon as Name } from "@/content/hospital";

const eye = <><path d="M2.500 11S6 5 12 5s9.500 6 9.500 6-3.500 6-9.500 6-9.500-6-9.500-6Z" /><circle cx="12" cy="11" r="2.600" /></>;
const T = "M8 3.500c2 0 2.500 1 4 1s2-1 4-1c3 0 4.500 2.300 4.500 5 0 3-1.500 4.500-2 7.500-.4 2.700-.8 4.500-2.200 4.500-2 0-1.300-6-4.300-6s-2.300 6-4.300 6c-1.400 0-1.800-1.800-2.200-4.500-.5-3-2-4.500-2-7.500 0-2.700 1.500-5 4.500-5Z";

const art: Record<Name, React.ReactNode> = {
  haze: <><path d="M2.500 9.500S6 4 12 4s9.500 5.500 9.500 5.500" /><circle cx="12" cy="10.500" r="2.600" /><path d="M3 15h7m3 0h8M6 19h4m3 0h5" /></>,
  book: <path d="M12 6.500C10 5 7 4.500 3 4.500v13c4 0 7 .5 9 2 2-1.500 5-2 9-2v-13c-4 0-7 .5-9 2Zm0 0v13M6 9h3m-3 3.500h3M15 9h3m-3 3.500h3" />,
  tears: <><path d="M2.500 8.500S6 3.500 12 3.500s9.500 5 9.500 5-3.500 5-9.500 5-9.500-5-9.500-5Z" /><circle cx="12" cy="8.500" r="2" /><path d="M8 16.500c1 1.300 1.500 2 1.500 2.700a1.500 1.500 0 0 1-3 0c0-.7.5-1.400 1.500-2.700Zm8 0c1 1.300 1.500 2 1.500 2.700a1.500 1.500 0 0 1-3 0c0-.7.5-1.400 1.500-2.700Z" /></>,
  itch: <>{eye}<path d="m5 11 2 .6L6.600 13M19 11l-2 .6.400 1.400M4 20.500l2-1.500 2 1.500 2-1.500 2 1.500 2-1.500 2 1.500 2-1.500 2 1.500" /></>,
  sugar: <path d="M12 2.500c4.300 5 6.500 8.400 6.500 11.700a6.500 6.500 0 0 1-13 0c0-3.300 2.200-6.700 6.500-11.700ZM12 11v6m-3-3h6" />,
  pain: <><path d={T} /><path d="m13 6.500-2.500 3h3l-2.500 3" /></>,
  blood: <><path d="M3 13V8.500C3 6 4.500 4 6.800 4S10.500 6 10.500 8.500V13m3 0V8.500C13.500 6 15 4 17.200 4S21 6 21 8.500V13" /><path d="M2 13c2-1.500 3.500 1 5 0s3-1 5 0 3.500 1 5 0 3-1.500 5 0" /><path d="M12 16.500c1.200 1.500 1.800 2.400 1.800 3.200a1.800 1.800 0 0 1-3.600 0c0-.8.6-1.700 1.800-3.200Z" fill="currentColor" /></>,
  hole: <><path d={T} /><circle cx="12" cy="8.800" r="2.300" fill="currentColor" stroke="none" /></>,
  missing: <path d={T} strokeDasharray="2.600 3" />,
  stain: <><path d={T} /><path d="M5 9.500c2-1.400 3.500 1 5 0s2.500-1 4 0 3-1.200 5 0" /></>,
};

export function SymptomIcon({ name, className = "size-7" }: { name: Name; className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.700" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{art[name]}</svg>;
}
