type D = { active: string };
type L = Record<string, { text: string; x: number; y: number; to: [number, number]; end?: boolean }>;

function Label({ labels, active }: { labels: L; active: string }) {
  const l = labels[active];
  if (!l) return null;
  const w = l.text.length * 9.4 + 24;
  const left = l.end ? l.x - w : l.x;
  return (
    <g>
      <path d={`M${left + w / 2} ${l.y} L${l.to[0]} ${l.to[1]}`} stroke="#0e1538" strokeWidth="2" />
      <circle cx={l.to[0]} cy={l.to[1]} r="5" fill="#0e1538" />
      <g className="tag">
      <rect x={left} y={l.y - 17} width={w} height="34" rx="6" fill="#0e1538" />
      <text x={left + w / 2} y={l.y + 6} textAnchor="middle" fontSize="17" fontWeight="600" fill="#fff">{l.text}</text>
      </g>
    </g>
  );
}

const eyeLabels: L = {
  focus: { text: "Light focuses here", x: 470, y: 24, to: [392, 200], end: true },
  lens: { text: "Lens", x: 170, y: 34, to: [181, 172] },
  retina: { text: "Retina", x: 400, y: 50, to: [364, 114] },
  nerve: { text: "Optic nerve", x: 350, y: 372, to: [424, 252] },
  tear: { text: "Tear film", x: 8, y: 330, to: [107, 214] },
  conj: { text: "Conjunctiva", x: 40, y: 34, to: [170, 85] },
  aqueous: { text: "Eye fluid", x: 8, y: 330, to: [136, 214] },
};

export function EyeDiagram({ active }: D) {
  const c = (...p: string[]) => ({ "data-p": "", className: active === "all" || p.includes(active) ? "" : "dim" });
  return (
    <svg viewBox="0 0 480 400" className="dia h-full w-full overflow-visible" role="img" aria-label="Side view of the eye showing the part each treatment is for">
      <defs>
        <radialGradient id="vit" cx=".4" cy=".35" r=".8"><stop offset="0" stopColor="#f6faff" /><stop offset="1" stopColor="#bcd0f6" /></radialGradient>
        <linearGradient id="len" x1="0" x2="1"><stop offset="0" stopColor="#fff3cf" /><stop offset="1" stopColor="#f2bd55" /></linearGradient>
      </defs>
      <g {...c("nerve")}>
        <path d="M398 212c26 6 44 20 82 34v36c-40-10-66-22-92-32Z" fill="#f3b63f" />
        <path d="M402 226c26 8 46 20 78 30M398 238c26 8 50 20 82 30" stroke="#b67a14" strokeWidth="3" fill="none" />
      </g>
      <g {...c()}>
        <circle cx="270" cy="200" r="146" fill="#fff" stroke="#c3cbe6" strokeWidth="3" />
        <circle cx="270" cy="200" r="132" fill="url(#vit)" />
      </g>
      <g {...c("retina")} fill="none" strokeLinecap="round">
        <path d="M262 71a129 129 0 1 1 0 258" stroke="#e8432f" strokeWidth="13" />
        <path d="M388 222c-10-40-30-72-66-98m66 98c-14 40-34 62-70 82M372 178c-14-4-22-14-28-28m30 104c-14 2-24 10-30 22" stroke="#a3211a" strokeWidth="3.500" />
      </g>
      <path {...c("aqueous")} d="M152 118c-62 40-62 124 0 164l10-34V152Z" fill="#7fc4f5" />
      <path {...c()} d="M152 116c-66 42-66 126 0 168" fill="none" stroke="#8fa6e6" strokeWidth="9" />
      <path {...c("tear")} d="M143 112c-72 48-72 128 0 176" fill="none" stroke="#0a7fe0" strokeWidth="6" strokeLinecap="round" />
      <g {...c()} fill="#8a4a1c"><path d="M154 118c14 6 20 26 16 50-10-8-18-26-16-50Z" /><path d="M154 282c14-6 20-26 16-50-10 8-18 26-16 50Z" /></g>
      <ellipse {...c("lens", "focus")} cx="188" cy="200" rx="21" ry="50" fill="url(#len)" stroke="#c98a1c" strokeWidth="2.500" />
      <g {...c("conj")} fill="none" stroke="#f0776a" strokeWidth="9" strokeLinecap="round">
        <path d="M148 109c14-18 32-33 54-43" /><path d="M148 291c14 18 32 33 54 43" />
      </g>
      {(active === "focus") && (
        <g fill="none" stroke="#e8432f" strokeWidth="3"><path d="M0 170h188l204 30" /><path d="M0 230h188l204-30" /><path d="M0 200h392" /></g>
      )}
      <Label labels={eyeLabels} active={active} />
    </svg>
  );
}

const toothLabels: L = {
  tartar: { text: "Tartar at the gum line", x: 6, y: 26, to: [116, 172] },
  pulp: { text: "Infected nerve", x: 6, y: 26, to: [172, 150] },
  gum: { text: "Gum", x: 14, y: 130, to: [62, 206] },
  root: { text: "Whole tooth", x: 6, y: 26, to: [140, 110] },
  implant: { text: "Implant", x: 330, y: 26, to: [374, 96] },
  filling: { text: "Filling", x: 100, y: 22, to: [192, 92] },
  enamel: { text: "Enamel", x: 270, y: 22, to: [262, 100] },
};

export function ToothDiagram({ active }: D) {
  const c = (...p: string[]) => ({ "data-p": "", className: active === "all" || p.includes(active) ? "" : "dim" });
  return (
    <svg viewBox="0 0 480 400" className="dia h-full w-full overflow-visible" role="img" aria-label="Cut-away view of a tooth and an implant showing the part each treatment is for">
      <defs>
        <linearGradient id="ena" x1="0" x2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#dfe5f5" /></linearGradient>
        <linearGradient id="met" x1="0" x2="1"><stop offset="0" stopColor="#8791ad" /><stop offset=".35" stopColor="#eef1f8" /><stop offset="1" stopColor="#6a7390" /></linearGradient>
      </defs>
      <g {...c()}>
        <path d="M-300 246H0c60-14 80-6 118 0h146c40-6 60-4 82 0h60c26-8 50-6 74 0h300v400H-300Z" fill="#f3d9b1" />
        <g fill="#e2bd8a"><circle cx="40" cy="300" r="7" /><circle cx="86" cy="350" r="9" /><circle cx="292" cy="320" r="8" /><circle cx="444" cy="330" r="8" /><circle cx="190" cy="330" r="7" /><circle cx="320" cy="368" r="6" /><circle cx="24" cy="366" r="6" /></g>
      </g>
      <path {...c("gum")} d="M-300 192H0c40-10 84-8 122-18 8 20 8 34 8 74-50-8-80-12-130 0H-300Zm558-18c26 14 56 14 92 6l4 66c-36-6-60-4-104 2 0-40 0-54 8-74Zm140 6c30 8 56 6 82 12h300v54H480c-26-6-50-8-86 0Z" fill="#f0827a" />
      <path {...c("root", "enamel")} d="M118 190c-14-40-14-90 4-112 16-20 36 0 54 6 10 3 18 3 28 0 18-6 38-26 54-6 18 22 18 72 4 112Z" fill="url(#ena)" stroke="#aab4d6" strokeWidth="2.500" />
      <path {...c("root")} d="M130 190c-10-40-8-78 4-92 14-10 30 4 56 4s42-14 56-4c12 14 14 52 4 92 2 50-4 110-18 146-6 14-18 12-20-4-4-42-6-70-22-82-16 12-18 40-22 82-2 16-14 18-20 4-14-36-20-96-18-146Z" fill="#f9dfa6" />
      <path {...c("pulp", "root")} d="M160 132c10-8 20 6 30 6s20-14 30-6c10 14 6 44 4 64 2 44 2 94-3 132-5-38-9-88-17-114-8-10-20-10-28 0-8 26-12 76-17 114-5-38-5-88-3-132-2-20-6-50 4-64Z" fill="#e23b2c" />
      <path {...c("filling")} d="M170 80c4 2 6 3 10 4 8 2 14 2 24 0l8-3c-2 18-8 32-22 32s-18-15-20-33Z" fill="#1d35c9" />
      <g {...c("tartar")} fill="#c99a1e"><path d="M106 150c-8 10-6 30 8 40l14 2c-6-14-10-28-12-42Z" /><path d="M274 150c8 10 6 30-8 40l-14 2c6-14 10-28 12-42Z" /></g>
      <g {...c("implant")}>
        <path d="M330 188c-12-34-12-78 2-96 12-16 26-2 42 0 16-2 30-16 42 0 14 18 14 62 2 96Z" fill="url(#ena)" stroke="#aab4d6" strokeWidth="2.500" />
        <path d="M362 188h24l-3 28h-18Z" fill="url(#met)" />
        <path d="M354 216h40l-6 112q-14 18-28 0Z" fill="url(#met)" />
        <path d="m352 232 44 8m-43 10 42 8m-41 10 40 8m-39 10 38 8m-37 10 36 8" stroke="#4d5674" strokeWidth="4" strokeLinecap="round" />
      </g>
      <Label labels={toothLabels} active={active} />
    </svg>
  );
}
