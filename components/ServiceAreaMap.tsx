"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, HelpCircle, MapPin, Search } from "lucide-react";
import { areas } from "@/data/content";
import { site } from "@/lib/site";

// Simple equirectangular projection for the region (lng -120.12..-119.48, lat 39.08..39.74)
const B = { minLng: -120.12, maxLng: -119.48, minLat: 39.08, maxLat: 39.74 };
const W = 600;
const H = 560;
const proj = (lat: number, lng: number) => ({
  x: ((lng - B.minLng) / (B.maxLng - B.minLng)) * W,
  y: ((B.maxLat - lat) / (B.maxLat - B.minLat)) * H,
});

export function RegionMap({ active, onSelect }: { active?: string; onSelect?: (slug: string) => void }) {
  const tahoe = proj(39.09, -120.04);
  const base = proj(site.geo.lat, site.geo.lng);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Map of Apex Landscaping service areas in Northern Nevada">
      <defs>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#C5A477" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#C5A477" stopOpacity="0" />
        </radialGradient>
        <pattern id="contours" width="600" height="560" patternUnits="userSpaceOnUse">
          <image href="/images/brand/topo.svg" width="700" height="700" opacity="0.6" />
        </pattern>
      </defs>
      <rect width={W} height={H} rx="28" fill="#1f3a2c" />
      <rect width={W} height={H} rx="28" fill="url(#contours)" />
      {/* Sierra ridge suggestion */}
      <path d="M0,120 C60,160 40,260 70,330 C100,410 60,470 90,560 L0,560 Z" fill="#172c22" opacity="0.8" />
      {/* Lake Tahoe */}
      <path
        d={`M${tahoe.x - 40},${H} C${tahoe.x - 58},${tahoe.y - 30} ${tahoe.x - 30},${tahoe.y - 120} ${tahoe.x + 10},${tahoe.y - 132} C${tahoe.x + 48},${tahoe.y - 120} ${tahoe.x + 56},${tahoe.y - 40} ${tahoe.x + 42},${H} Z`}
        fill="#4f7a86"
        opacity="0.55"
      />
      <text x={tahoe.x - 10} y={H - 40} fill="#cfe2e6" fontSize="12" fontStyle="italic" textAnchor="middle" opacity="0.8">Lake Tahoe</text>
      {/* I-80 & US-395 suggestion */}
      <path d={`M0,${proj(39.52, -120.1).y} L${W},${proj(39.58, -119.5).y}`} stroke="#c5a477" strokeOpacity="0.25" strokeWidth="2" strokeDasharray="6 6" />
      <path d={`M${proj(39.72, -119.93).x},0 L${proj(39.53, -119.81).x},${proj(39.53, -119.81).y} L${proj(39.16, -119.77).x},${H}`} stroke="#c5a477" strokeOpacity="0.25" strokeWidth="2" strokeDasharray="6 6" fill="none" />
      {/* home base glow */}
      <circle cx={base.x} cy={base.y} r="120" fill="url(#glow)" />
      {areas.map((a) => {
        const p = proj(a.lat, a.lng);
        const isA = active === a.slug;
        return (
          <g key={a.slug} className="cursor-pointer" onClick={() => onSelect?.(a.slug)}>
            <a href={`/service-areas/${a.slug}`} aria-label={`${a.name} service area`} onClick={(e) => onSelect && e.preventDefault()}>
              <circle cx={p.x} cy={p.y} r={isA ? 16 : 11} fill="#C5A477" opacity={isA ? 0.35 : 0.2}>
                <animate attributeName="r" values={isA ? "16;22;16" : "11;15;11"} dur="2.4s" repeatCount="indefinite" />
              </circle>
              <circle cx={p.x} cy={p.y} r="6" fill={isA ? "#a6c956" : "#C5A477"} stroke="#172c22" strokeWidth="2" />
              <text x={a.slug === "reno" || a.slug === "verdi" ? p.x - 12 : p.x + 12} y={a.slug === "sparks" ? p.y + 20 : p.y + 4} textAnchor={a.slug === "reno" || a.slug === "verdi" ? "end" : "start"} fill="#f7f5ef" fontSize="14" fontWeight="700" fontFamily="Manrope Variable, sans-serif">
                {a.name}
              </text>
            </a>
          </g>
        );
      })}
      <text x={W - 20} y={30} textAnchor="end" fill="#f7f5ef" opacity="0.5" fontSize="11" letterSpacing="2">NORTHERN NEVADA</text>
    </svg>
  );
}

export function ZipChecker() {
  const [zip, setZip] = useState("");
  const [result, setResult] = useState<null | { ok: boolean; area?: string; slug?: string }>(null);

  const check = (e: React.FormEvent) => {
    e.preventDefault();
    const z = zip.trim().slice(0, 5);
    if (!/^\d{5}$/.test(z)) {
      setResult(null);
      return;
    }
    const a = areas.find((x) => x.zips.includes(z));
    setResult(a ? { ok: true, area: a.name, slug: a.slug } : { ok: false });
  };

  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-forest/10 sm:p-8">
      <p className="font-display text-lg font-bold text-forest">Check your ZIP code</p>
      <form onSubmit={check} className="mt-4 flex gap-2">
        <label htmlFor="zip" className="sr-only">ZIP code</label>
        <div className="relative flex-1">
          <MapPin className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-sage" aria-hidden />
          <input
            id="zip"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={5}
            placeholder="e.g. 89506"
            value={zip}
            onChange={(e) => setZip(e.target.value.replace(/\D/g, ""))}
            className="field !pl-10"
          />
        </div>
        <button className="btn btn-dark !px-5" type="submit"><Search className="h-4 w-4" aria-hidden /> Check</button>
      </form>
      <div aria-live="polite" className="mt-4 text-sm">
        {result?.ok && (
          <p className="flex items-start gap-2 text-forest">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sage" aria-hidden />
            <span>
              Great news — <strong>{result.area}</strong> is in our regular service area.{" "}
              <Link href={`/estimate?zip=${zip}`} className="font-semibold underline decoration-sand underline-offset-4">Request your free estimate →</Link>
            </span>
          </p>
        )}
        {result && !result.ok && (
          <p className="flex items-start gap-2 text-charcoal/80">
            <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-sand" aria-hidden />
            <span>
              That ZIP isn&apos;t on our standard list, but we may still be able to help — especially for larger projects.{" "}
              <Link href={`/estimate?zip=${zip}`} className="font-semibold text-forest underline decoration-sand underline-offset-4">Send a request</Link> or call{" "}
              <a href={site.phoneHref} className="font-semibold text-forest">{site.phone}</a> to confirm coverage.
            </span>
          </p>
        )}
      </div>
    </div>
  );
}

export default function ServiceAreaExplorer() {
  const [active, setActive] = useState("north-valleys");
  const a = areas.find((x) => x.slug === active)!;
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_1fr]">
      <div className="overflow-hidden rounded-[28px] shadow-2xl">
        <RegionMap active={active} onSelect={setActive} />
      </div>
      <div className="space-y-5">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Service areas">
          {areas.map((x) => (
            <button key={x.slug} role="tab" aria-selected={x.slug === active} onClick={() => setActive(x.slug)} className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${x.slug === active ? "bg-forest text-white" : "bg-white text-forest ring-1 ring-forest/10 hover:ring-forest/40"}`}>
              {x.name}
            </button>
          ))}
        </div>
        <div className="rounded-3xl bg-forest p-7 text-white">
          <p className="eyebrow text-sand">{a.slug === "north-valleys" ? "Home base" : "Service area"}</p>
          <p className="mt-2 font-display text-2xl font-extrabold">{a.name}</p>
          <p className="mt-3 text-sm leading-relaxed text-white/75">{a.intro}</p>
          <Link href={`/service-areas/${a.slug}`} className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-sand hover:text-white">
            Landscaping in {a.name} →
          </Link>
        </div>
        <ZipChecker />
      </div>
    </div>
  );
}
