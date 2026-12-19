"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Info, RotateCcw, Save } from "lucide-react";
import { PLAN_KEY, type SavedPlan } from "@/lib/estimate";

type State = {
  lawn: "grass" | "turf";
  patio: "pavers" | "concrete";
  rock: boolean;
  plants: boolean;
  pergola: boolean;
  firepit: boolean;
  kitchen: boolean;
  water: boolean;
  wall: boolean;
};

const initial: State = { lawn: "turf", patio: "pavers", rock: true, plants: true, pergola: false, firepit: true, kitchen: false, water: false, wall: false };

const toggles: { key: keyof State; label: string }[] = [
  { key: "rock", label: "Decorative rock" },
  { key: "plants", label: "Trees & plants" },
  { key: "pergola", label: "Pergola" },
  { key: "firepit", label: "Fire pit" },
  { key: "kitchen", label: "Outdoor kitchen" },
  { key: "water", label: "Water feature" },
  { key: "wall", label: "Retaining wall" },
];

const Fade = ({ show, children }: { show: boolean; children: React.ReactNode }) => (
  <AnimatePresence>
    {show && (
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }}>
        {children}
      </motion.g>
    )}
  </AnimatePresence>
);

function Scene({ s }: { s: State }) {
  const trees = [
    [70, 330, 34], [730, 320, 40], [742, 470, 28], [60, 500, 26], [400, 540, 22], [610, 540, 24],
  ] as const;
  const shrubs = [[120, 300], [150, 315], [690, 290], [700, 520], [250, 540], [520, 545], [96, 430]] as const;
  return (
    <svg viewBox="0 0 800 580" className="h-auto w-full" role="img" aria-label="Conceptual top-down backyard plan reflecting your selections">
      <defs>
        <pattern id="pavers" width="28" height="18" patternUnits="userSpaceOnUse">
          <rect width="28" height="18" fill="#b89a74" />
          <rect x="1" y="1" width="12" height="7" rx="1.5" fill="#a8865e" /><rect x="15" y="1" width="12" height="7" rx="1.5" fill="#c3a57f" />
          <rect x="-6" y="10" width="12" height="7" rx="1.5" fill="#c3a57f" /><rect x="8" y="10" width="12" height="7" rx="1.5" fill="#9f7f59" /><rect x="22" y="10" width="12" height="7" rx="1.5" fill="#b08e66" />
        </pattern>
        <pattern id="concrete" width="80" height="80" patternUnits="userSpaceOnUse">
          <rect width="80" height="80" fill="#c9c6bd" /><path d="M0 0H80M0 0V80" stroke="#aeaa9f" strokeWidth="1.5" />
          <circle cx="23" cy="31" r="1" fill="#b8b4aa" /><circle cx="61" cy="57" r="1" fill="#b8b4aa" /><circle cx="44" cy="12" r="0.8" fill="#d6d3cb" />
        </pattern>
        <pattern id="grass" width="60" height="60" patternUnits="userSpaceOnUse">
          <rect width="30" height="60" fill="#6f9a45" /><rect x="30" width="30" height="60" fill="#79a64c" />
          <path d="M5 8l1-4M18 40l1-4M40 22l1-4M52 50l1-4" stroke="#5c853a" strokeWidth="1" />
        </pattern>
        <pattern id="turf" width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" fill="#4fae3c" /><path d="M1 7l1-3M5 6l1-3" stroke="#5fc24a" strokeWidth="0.8" />
        </pattern>
        <pattern id="rock" width="24" height="24" patternUnits="userSpaceOnUse">
          <rect width="24" height="24" fill="#d8ccb5" />
          <circle cx="4" cy="5" r="2.4" fill="#bfae92" /><circle cx="14" cy="3" r="2" fill="#e8dfcf" /><circle cx="20" cy="12" r="2.6" fill="#a99678" />
          <circle cx="9" cy="14" r="2.2" fill="#cdbfa6" /><circle cx="3" cy="20" r="2" fill="#9c8a6e" /><circle cx="15" cy="20" r="2.4" fill="#e2d7c4" />
        </pattern>
        <pattern id="dirt" width="30" height="30" patternUnits="userSpaceOnUse">
          <rect width="30" height="30" fill="#cdb48e" /><circle cx="8" cy="9" r="1" fill="#b99f78" /><circle cx="22" cy="20" r="1.2" fill="#b99f78" />
        </pattern>
        <pattern id="stone" width="36" height="16" patternUnits="userSpaceOnUse">
          <rect width="36" height="16" fill="#8b8172" /><rect x="1" y="1" width="16" height="6" rx="1" fill="#a39886" /><rect x="19" y="1" width="16" height="6" rx="1" fill="#978c7a" />
          <rect x="-8" y="9" width="16" height="6" rx="1" fill="#9d927f" /><rect x="10" y="9" width="16" height="6" rx="1" fill="#aa9f8c" /><rect x="28" y="9" width="16" height="6" rx="1" fill="#958a77" />
        </pattern>
        <radialGradient id="fire" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#ffd27a" /><stop offset="45%" stopColor="#f08a2c" /><stop offset="100%" stopColor="#f08a2c" stopOpacity="0" /></radialGradient>
        <radialGradient id="pond" cx="40%" cy="40%" r="70%"><stop offset="0%" stopColor="#8fd0dc" /><stop offset="100%" stopColor="#3b7f93" /></radialGradient>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="3" dy="5" stdDeviation="4" floodColor="#000" floodOpacity="0.28" /></filter>
      </defs>

      {/* base yard */}
      <rect width="800" height="580" fill={s.rock ? "url(#rock)" : "url(#dirt)"} />
      {/* fence */}
      <rect x="6" y="6" width="788" height="568" fill="none" stroke="#9b6b3f" strokeWidth="8" strokeDasharray="2 3" />

      {/* lawn */}
      <motion.rect layout x="170" y="300" width="400" height="200" rx="6" fill={s.lawn === "grass" ? "url(#grass)" : "url(#turf)"} />
      <rect x="166" y="296" width="408" height="208" rx="8" fill="none" stroke="#a88a63" strokeWidth="6" />

      {/* house */}
      <rect x="0" y="0" width="800" height="118" fill="#55524a" />
      <path d="M0 118H800" stroke="#3b3934" strokeWidth="4" />
      {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${i * 50} 0V118`} stroke="#4b4841" strokeWidth="1" />)}
      <text x="400" y="66" textAnchor="middle" fill="#f7f5ef" fontSize="14" letterSpacing="6" fontWeight="700" opacity="0.8">HOME</text>
      <rect x="250" y="106" width="70" height="12" fill="#c5a477" />

      {/* patio */}
      <rect x="150" y="118" width="300" height="140" fill={s.patio === "pavers" ? "url(#pavers)" : "url(#concrete)"} stroke={s.patio === "pavers" ? "#8f704d" : "#9d998e"} strokeWidth="4" />
      {/* walkway */}
      <path d="M300 258 C300 290 260 300 240 300" stroke={s.patio === "pavers" ? "#a8865e" : "#bdb9ae"} strokeWidth="26" fill="none" />

      {/* pergola */}
      <Fade show={s.pergola}>
        <g filter="url(#shadow)">
          {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={168 + i * 32} y="128" width="7" height="120" fill="#6d4b2d" opacity="0.9" />)}
          <rect x="160" y="140" width="280" height="9" fill="#5a3c22" /><rect x="160" y="226" width="280" height="9" fill="#5a3c22" />
          {[[164, 136], [430, 136], [164, 228], [430, 228]].map(([x, y]) => <rect key={`${x}${y}`} x={x} y={y} width="16" height="16" fill="#3f2a17" />)}
        </g>
      </Fade>

      {/* kitchen */}
      <Fade show={s.kitchen}>
        <g filter="url(#shadow)">
          <path d="M470 124H640V160H506V250H470Z" fill="#6b655b" stroke="#3a3731" strokeWidth="3" />
          <rect x="530" y="130" width="46" height="24" rx="3" fill="#b9bcbf" stroke="#7b7e82" strokeWidth="2" />
          <path d="M536 136h34M536 142h34M536 148h34" stroke="#7b7e82" />
          <rect x="476" y="190" width="24" height="18" rx="2" fill="#8fb3c0" />
          {[[548, 178], [580, 178], [612, 178]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="9" fill="#2f2c27" />)}
        </g>
      </Fade>

      {/* fire pit */}
      <Fade show={s.firepit}>
        <g>
          <circle cx="660" cy="230" r="62" fill={s.patio === "pavers" ? "url(#pavers)" : "url(#concrete)"} stroke="#8f704d" strokeWidth="4" />
          <circle cx="660" cy="230" r="70" fill="url(#fire)" opacity="0.35">
            <animate attributeName="opacity" values="0.25;0.45;0.25" dur="1.8s" repeatCount="indefinite" />
          </circle>
          <circle cx="660" cy="230" r="19" fill="#5f5a52" stroke="#3a3731" strokeWidth="4" />
          <circle cx="660" cy="230" r="11" fill="url(#fire)" />
          {[0, 72, 144, 216, 288].map((deg) => {
            const r = (deg * Math.PI) / 180;
            return <rect key={deg} x={660 + Math.cos(r) * 42 - 10} y={230 + Math.sin(r) * 42 - 10} width="20" height="20" rx="5" fill="#e9e2d2" stroke="#9c9381" transform={`rotate(${deg} ${660 + Math.cos(r) * 42} ${230 + Math.sin(r) * 42})`} filter="url(#shadow)" />;
          })}
        </g>
      </Fade>

      {/* water feature */}
      <Fade show={s.water}>
        <g filter="url(#shadow)">
          <path d="M60 210 C60 160 140 150 140 200 C140 240 110 250 90 260 C60 270 60 240 60 210Z" fill="url(#pond)" stroke="#7b7364" strokeWidth="6" />
          <circle cx="100" cy="200" r="6" fill="#d9f2f6"><animate attributeName="r" values="4;10;4" dur="2s" repeatCount="indefinite" /><animate attributeName="opacity" values="1;0.2;1" dur="2s" repeatCount="indefinite" /></circle>
        </g>
      </Fade>

      {/* retaining wall */}
      <Fade show={s.wall}>
        <path d="M20 556 C200 520 600 520 780 556" stroke="url(#stone)" strokeWidth="22" fill="none" filter="url(#shadow)" />
      </Fade>

      {/* plants */}
      <Fade show={s.plants}>
        <g>
          {shrubs.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="11" fill="#86a35a" stroke="#5f7c3b" strokeWidth="2" />)}
          {trees.map(([x, y, r]) => (
            <g key={`${x}-${y}`} filter="url(#shadow)">
              <circle cx={x} cy={y} r={r} fill="#4c7a3a" opacity="0.92" />
              <circle cx={x - r * 0.25} cy={y - r * 0.25} r={r * 0.55} fill="#5f9147" />
              <circle cx={x} cy={y} r="3" fill="#4a3320" />
            </g>
          ))}
          {[[200, 520], [470, 530], [700, 400]].map(([x, y]) => (
            <g key={x}><circle cx={x} cy={y} r="8" fill="#b9a2c9" /><circle cx={x + 10} cy={y + 4} r="6" fill="#e3c26b" /></g>
          ))}
        </g>
      </Fade>

      {/* compass / label */}
      <g transform="translate(740 150)" opacity="0.7"><circle r="16" fill="#172c22" /><path d="M0-11L5 4 0 1-5 4Z" fill="#c5a477" /><text y="-20" textAnchor="middle" fontSize="9" fill="#172c22" fontWeight="700">N</text></g>
    </svg>
  );
}

export default function Visualizer() {
  const [s, setS] = useState<State>(initial);
  const [saved, setSaved] = useState(false);

  const describe = () => {
    const items = [
      s.lawn === "turf" ? "Artificial turf" : "Natural sod",
      s.patio === "pavers" ? "Pavers" : "Concrete",
      ...toggles.filter((t) => s[t.key]).map((t) => t.label),
    ];
    return items;
  };

  const save = () => {
    const map: Record<string, string> = {
      "Decorative rock": "Decorative rock", "Trees & plants": "Planting", Pergola: "Pergola", "Fire pit": "Fire pit", "Outdoor kitchen": "Outdoor kitchen",
      "Water feature": "Water feature", "Retaining wall": "Retaining walls", "Artificial turf": "Artificial turf", "Natural sod": "Natural sod", Pavers: "Pavers", Concrete: "Concrete",
    };
    const items = describe();
    const plan: SavedPlan = {
      source: "visualizer",
      services: items.map((i) => map[i]).filter(Boolean),
      summary: `Outdoor Space Visualizer selections (conceptual):\n- ${items.join("\n- ")}`,
    };
    try {
      sessionStorage.setItem(PLAN_KEY, JSON.stringify(plan));
    } catch {}
    setSaved(true);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <div>
        <div className="overflow-hidden rounded-[28px] bg-white p-3 shadow-xl ring-1 ring-forest/10">
          <Scene s={s} />
        </div>
        <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-charcoal/60">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden />
          This is a conceptual planning tool — not an engineering drawing or an exact representation of your finished project. Layout, sizes and materials are finalized during your on-site consultation.
        </p>
      </div>

      <div className="space-y-6">
        <div className="card p-6">
          <p className="label">Lawn surface</p>
          <Segmented value={s.lawn} onChange={(v) => setS({ ...s, lawn: v as State["lawn"] })} options={[["grass", "Natural grass"], ["turf", "Artificial turf"]]} />
          <p className="label mt-5">Patio surface</p>
          <Segmented value={s.patio} onChange={(v) => setS({ ...s, patio: v as State["patio"] })} options={[["pavers", "Pavers"], ["concrete", "Concrete"]]} />
          <p className="label mt-5">Features</p>
          <div className="grid grid-cols-2 gap-2">
            {toggles.map((t) => {
              const on = s[t.key] as boolean;
              return (
                <button key={t.key} type="button" role="switch" aria-checked={on} onClick={() => { setS({ ...s, [t.key]: !on }); setSaved(false); }} className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition ${on ? "bg-forest text-white" : "bg-ivory text-forest hover:bg-ivory-2"}`}>
                  {t.label}
                  <span className={`relative h-5 w-9 rounded-full transition ${on ? "bg-sand" : "bg-forest/20"}`}><span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${on ? "left-[18px]" : "left-0.5"}`} /></span>
                </button>
              );
            })}
          </div>
          <button type="button" onClick={() => { setS(initial); setSaved(false); }} className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-charcoal/55 hover:text-forest">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Reset
          </button>
        </div>
        <div className="rounded-3xl bg-forest p-6 text-white">
          <p className="eyebrow text-sand">Your selections</p>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {describe().map((d) => <li key={d} className="rounded-full bg-white/10 px-2.5 py-1 text-xs">{d}</li>)}
          </ul>
          {!saved ? (
            <button type="button" onClick={save} className="btn btn-primary mt-5 w-full"><Save className="h-4 w-4" aria-hidden /> Save Design</button>
          ) : (
            <div className="mt-5 space-y-2">
              <p className="flex items-center gap-2 text-sm text-lime"><Check className="h-4 w-4" aria-hidden /> Design saved for this visit</p>
              <Link href="/estimate?from=visualizer" className="btn btn-primary w-full">Attach to Estimate Request</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Segmented({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: [string, string][] }) {
  return (
    <div role="radiogroup" className="grid grid-cols-2 gap-1 rounded-xl bg-ivory p-1">
      {options.map(([v, l]) => (
        <button key={v} type="button" role="radio" aria-checked={value === v} onClick={() => onChange(v)} className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${value === v ? "bg-white text-forest shadow" : "text-charcoal/60 hover:text-forest"}`}>
          {l}
        </button>
      ))}
    </div>
  );
}
