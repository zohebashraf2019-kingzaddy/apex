"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Snowflake, ArrowRight } from "lucide-react";
import { promotions } from "@/data/content";

/** Shows the current season's campaign. No discounts are shown unless approved. */
export default function SeasonalPromo() {
  const [m, setM] = useState<number | null>(null);
  useEffect(() => setM(new Date().getMonth()), []);
  const p = promotions.find((x) => m !== null && x.months.includes(m)) ?? promotions[3];
  return (
    <section aria-label="Seasonal services" className="bg-sand text-forest">
      <div className="container-x flex flex-col items-start justify-between gap-3 py-4 sm:flex-row sm:items-center">
        <p className="flex items-center gap-3 text-sm">
          <Snowflake className="h-4 w-4 shrink-0" aria-hidden />
          <span className="font-display font-extrabold uppercase tracking-widest">{p.eyebrow}</span>
          <span className="hidden h-4 w-px bg-forest/30 sm:block" />
          <span><strong>{p.title}.</strong> <span className="hidden md:inline">{p.text}</span></span>
        </p>
        <Link href={p.href} className="inline-flex shrink-0 items-center gap-1 text-sm font-bold underline-offset-4 hover:underline">
          {p.cta} <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
