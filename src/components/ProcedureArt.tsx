type P = { step: number };
const show = (on: boolean) => ({ style: { opacity: on ? 1 : 0 } });

/** Front of the eye from the side: cloudy lens, opening, removal, clear lens. */
export function CataractArt({ step }: P) {
  const probe = ["translate(-330px,-232px)", "translate(-92px,-65px)", "translate(0,0)", "translate(-330px,-232px)"][step];
  return (
    <svg viewBox="0 0 680 480" className="proc h-auto w-full" role="img" aria-label="Side view of the eye during cataract surgery">
      <defs>
        <radialGradient id="pg" cx=".38" cy=".34" r=".8"><stop stopColor="#5f7df0" /><stop offset=".6" stopColor="#2a3fa8" /><stop offset="1" stopColor="#151f66" /></radialGradient>
        <radialGradient id="cl" cx=".4" cy=".35" r=".8"><stop stopColor="#f7ecd0" /><stop offset="1" stopColor="#b08a4a" /></radialGradient>
        <linearGradient id="io" x1="0" x2="1"><stop stopColor="#fff" /><stop offset="1" stopColor="#a8d8ff" /></linearGradient>
        <linearGradient id="st" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#fff" /><stop offset="1" stopColor="#8b95b8" /></linearGradient>
      </defs>
      <circle cx="430" cy="240" r="215" fill="#eef2ff" />
      <circle cx="430" cy="240" r="200" fill="url(#pg)" />
      <path d="M430 46a194 194 0 0 1 0 388" fill="none" stroke="#f0604f" strokeWidth="13" strokeLinecap="round" />
      <path d="M262 106C120 150 120 330 262 374Z" fill="#8fc6ff" fillOpacity=".34" />
      <path d="M262 106C120 150 120 330 262 374" fill="none" stroke="#cfe6ff" strokeWidth="12" strokeLinecap="round" />
      <path d="M256 122c30 8 46 36 38 74-20-16-36-44-38-74Zm0 236c30-8 46-36 38-74-20 16-36 44-38 74Z" fill="#a5622a" />
      <path d="M284 118l28 36m-14-44 20 40m-34 212 28-36m-14 44 20-40" stroke="#cfd8ff" strokeOpacity=".7" strokeWidth="2.500" />
      <g {...show(step < 3)} stroke="#ffc94d" strokeWidth="4" fill="none" strokeLinecap="round">
        <path d="M0 190h286M0 240h276M0 290h286" />
        <path d="M352 190 560 118M360 240l220 60M352 290l200 74" strokeOpacity=".45" strokeDasharray="3 13" />
      </g>
      <g {...show(step === 3)} stroke="#ffc94d" strokeWidth="4" fill="none" strokeLinecap="round">
        <path d="M0 190h318l302 50M0 240h620M0 290h318l302-50" /><circle cx="620" cy="240" r="9" fill="#ffc94d" />
      </g>
      <ellipse cx="318" cy="240" rx="44" ry="90" fill="#dfe8ff" fillOpacity=".14" stroke="#fff" strokeOpacity=".8" strokeWidth="2.500" />
      <ellipse cx="318" cy="240" rx="40" ry="85" fill="url(#cl)" {...show(step < 2)} />
      <g {...show(step === 2)} fill="#e6d2a4" stroke="#a37d3e" strokeWidth="1.500">
        <path d="m300 262 22-10 14 18-20 16Zm26-60 18 12-6 24-20-8Zm-26 98 24-6 8 14-16 12Zm-8-72 14 8-4 18-16-6Zm46 32 14 4-6 24-14-8Z" />
      </g>
      <g {...show(step === 3)} fill="none">
        <path d="M318 188c-16-6-18-20-4-30m4 134c16 6 18 20 4 30" stroke="#d6ecff" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="318" cy="240" rx="15" ry="54" fill="url(#io)" stroke="#fff" strokeWidth="2" />
      </g>
      <g style={{ transform: probe, opacity: step === 1 || step === 2 ? 1 : 0 }}>
        <g transform="rotate(35.100 305 216)">
          <rect x="-110" y="201" width="240" height="30" rx="12" fill="url(#st)" />
          <path d="M130 205l54 6h121v10H184l-54 6Z" fill="url(#st)" />
        </g>
      </g>
    </svg>
  );
}

const CROWN = "M118 190c-14-40-14-90 4-112 16-20 36 0 54 6 10 3 18 3 28 0 18-6 38-26 54-6 18 22 18 72 4 112Z";
const PULP = "M160 132c10-8 20 6 30 6s20-14 30-6c10 14 6 44 4 64 2 44 2 94-3 132-5-38-9-88-17-114-8-10-20-10-28 0-8 26-12 76-17 114-5-38-5-88-3-132-2-20-6-50 4-64Z";

/** Cut-away tooth: decay, opening, cleaning, sealing with a crown. */
export function RootCanalArt({ step }: P) {
  return (
    <svg viewBox="0 0 680 480" className="proc h-auto w-full" role="img" aria-label="Cut-away view of a tooth during root canal treatment">
      <defs>
        <linearGradient id="en" x1="0" x2="1"><stop stopColor="#fff" /><stop offset="1" stopColor="#cdd6f2" /></linearGradient>
        <linearGradient id="cr" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff" /><stop offset=".5" stopColor="#eef3ff" /><stop offset="1" stopColor="#b9c7f3" /></linearGradient>
        <linearGradient id="bn" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#d9b98a" /><stop offset="1" stopColor="#d9b98a" stopOpacity="0" /></linearGradient>
        <linearGradient id="sf"><stop offset=".05" stopColor="#000" /><stop offset=".25" stopColor="#fff" /><stop offset=".75" stopColor="#fff" /><stop offset=".95" stopColor="#000" /></linearGradient>
        <mask id="sd" maskUnits="userSpaceOnUse" x="0" y="0" width="680" height="480"><path d="M0 0h680v480H0Z" fill="url(#sf)" /></mask>
      </defs>
      <g mask="url(#sd)">
        <path d="M40 286c80-16 120-4 200-4h200c80 0 120-12 200 4v194H40Z" fill="url(#bn)" fillOpacity=".55" />
        <path d="M40 222c80-14 130-10 204-26 14 10 30 14 46 14v80c-80-8-170-14-250-2Zm396-26c74 16 124 12 204 26v66c-80-12-170-6-250 2v-80c16 0 32-4 46-14Z" fill="#e9776d" />
      </g>
      <g transform="translate(83 -50) scale(1.350)">
        <path d={CROWN} fill="url(#en)" />
        <path d="M130 190c-10-40-8-78 4-92 14-10 30 4 56 4s42-14 56-4c12 14 14 52 4 92 2 50-4 110-18 146-6 14-18 12-20-4-4-42-6-70-22-82-16 12-18 40-22 82-2 16-14 18-20 4-14-36-20-96-18-146Z" fill="#f6dba0" />
        <path d={PULP} fill="#e23b2c" {...show(step < 2)} />
        <path d={PULP} fill="#7b5a2c" fillOpacity=".55" {...show(step === 2)} />
        <path d={PULP} fill="#ff9a62" {...show(step === 3)} />
        <path d="M172 82c8 3 24 4 36 0 8 14 6 38-6 58-6 4-16 4-22-2-12-18-14-40-8-56Z" fill="#3b2615" {...show(step === 0)} />
        <path d="M166 80h48l-6 58h-36Z" fill="#101a4e" {...show(step === 1 || step === 2)} />
        <path d="M168 81c14 5 30 5 44 0l-5 57c-10 5-24 5-34 0Z" fill="#dfe6fb" {...show(step === 3)} />
        <g {...show(step === 2)} stroke="#f4f7ff" strokeWidth="3" strokeLinecap="round" fill="none">
          <path d="M176 60c-4 60-10 130-17 252M204 60c4 60 10 130 17 252" strokeDasharray="7 3" />
          <path d="M176 60V42m28 18V42" stroke="#ffc94d" strokeWidth="9" />
        </g>
        <path d="M112 196c-18-44-18-98 4-124 18-22 40-2 60 4 9 3 19 3 28 0 20-6 42-26 60-4 22 26 22 80 4 124-50 8-106 8-156 0Z" fill="url(#cr)" stroke="#fff" strokeWidth="2" className="crown" style={{ opacity: step === 3 ? 0.93 : 0, transform: step === 3 ? "none" : "translateY(-46px)" }} />
        <path d="M128 100c4-14 14-20 24-16-12 14-16 40-14 70-10-16-14-36-10-54Z" fill="#fff" {...show(step === 3)} />
      </g>
    </svg>
  );
}
