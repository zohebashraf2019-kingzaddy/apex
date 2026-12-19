"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft, ArrowRight, Building2, Check, ClipboardCopy, Clock, Edit3, Flame, Home, Landmark, Layers, Leaf, Printer, Send, Sparkles, Trees, Users,
} from "lucide-react";
import { ESTIMATE_DISCLAIMER, PLAN_KEY, budgets, estimateServices, projectSizes, type SavedPlan } from "@/lib/estimate";
import { site } from "@/lib/site";

type Q = { key: keyof Answers; title: string; sub: string; options: readonly string[]; multi?: boolean; icons?: Record<string, React.ElementType> };
type Answers = { propertyType: string; location: string; services: string[]; size: string; style: string; budget: string; timeline: string };

const questions: Q[] = [
  { key: "propertyType", title: "What type of property is it?", sub: "Step 1 · Property type", options: ["Residential", "Commercial", "HOA property", "Other"], icons: { Residential: Home, Commercial: Building2, "HOA property": Users, Other: Landmark } },
  { key: "location", title: "Where on the property?", sub: "Step 2 · Project location", options: ["Front yard", "Backyard", "Side yard", "Entire property", "Commercial outdoor space"] },
  { key: "services", title: "What would you like done?", sub: "Step 3 · Select all services that apply", options: estimateServices, multi: true },
  { key: "size", title: "About how large is the area?", sub: "Step 4 · Project size", options: projectSizes },
  { key: "style", title: "Which design style speaks to you?", sub: "Step 5 · Preferred design style", options: ["Modern luxury", "Desert xeriscape", "Traditional garden", "Natural landscape", "Family-friendly backyard", "Low-maintenance outdoor space", "Custom design"], icons: { "Modern luxury": Sparkles, "Desert xeriscape": Layers, "Traditional garden": Leaf, "Natural landscape": Trees, "Family-friendly backyard": Users, "Low-maintenance outdoor space": Clock, "Custom design": Flame } },
  { key: "budget", title: "What budget range are you considering?", sub: "Step 6 · Your budget preference (not Apex pricing)", options: budgets },
  { key: "timeline", title: "When would you like to start?", sub: "Step 7 · Timeline", options: ["As soon as possible", "Within 30 days", "Within 1–3 months", "Within 3–6 months", "Flexible"] },
];

const empty: Answers = { propertyType: "", location: "", services: [], size: "", style: "", budget: "", timeline: "" };

export default function Estimator() {
  const [step, setStep] = useState(0);
  const [a, setA] = useState<Answers>(empty);
  const [copied, setCopied] = useState(false);
  const q = questions[step];
  const isSummary = step === questions.length;

  const summaryText = useMemo(
    () =>
      [
        "Apex Landscaping Project Inquiry",
        `Property: ${a.propertyType || "—"}`,
        `Location: ${a.location || "—"}`,
        `Services: ${a.services.join(", ") || "—"}`,
        `Area: ${a.size || "—"}`,
        `Style: ${a.style || "—"}`,
        `Budget: ${a.budget || "—"}`,
        `Timeline: ${a.timeline || "—"}`,
      ].join("\n"),
    [a]
  );

  const val = q ? a[q.key] : null;
  const canNext = q ? (q.multi ? (val as string[]).length > 0 : !!val) : true;

  const pick = (opt: string) => {
    if (!q) return;
    if (q.multi) {
      const cur = a.services;
      setA({ ...a, services: cur.includes(opt) ? cur.filter((x) => x !== opt) : [...cur, opt] });
    } else {
      setA({ ...a, [q.key]: opt });
      setTimeout(() => setStep((s) => s + 1), 220);
    }
  };

  const savePlan = () => {
    const p: SavedPlan = {
      source: "estimator",
      propertyType: a.propertyType === "HOA property" ? "HOA property" : a.propertyType === "Commercial" ? "Commercial" : "Residential",
      services: a.services,
      size: a.size,
      budget: a.budget,
      summary: summaryText,
    };
    try {
      sessionStorage.setItem(PLAN_KEY, JSON.stringify(p));
    } catch {}
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${summaryText}\n\n${ESTIMATE_DISCLAIMER}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
      <div className="card relative min-h-[520px] overflow-hidden p-6 sm:p-10">
        {/* progress */}
        <div className="mb-8 flex items-center gap-3">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-forest/10">
            <motion.div className="h-full bg-sage" animate={{ width: `${(Math.min(step, questions.length) / questions.length) * 100}%` }} />
          </div>
          <span className="text-xs font-semibold text-charcoal/50">{Math.min(step + 1, 8)} / 8</span>
        </div>

        <AnimatePresence mode="wait">
          {!isSummary ? (
            <motion.div key={step} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}>
              <p className="eyebrow text-sage">{q.sub}</p>
              <h2 className="mt-3 text-3xl font-extrabold text-forest sm:text-4xl">{q.title}</h2>
              <div role={q.multi ? "group" : "radiogroup"} aria-label={q.title} className={`mt-8 grid gap-3 ${q.options.length > 8 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
                {q.options.map((o) => {
                  const sel = q.multi ? a.services.includes(o) : val === o;
                  const Icon = q.icons?.[o];
                  return (
                    <button
                      key={o}
                      type="button"
                      role={q.multi ? "checkbox" : "radio"}
                      aria-checked={sel}
                      onClick={() => pick(o)}
                      className={`group flex items-center gap-3 rounded-2xl border px-4 py-4 text-left text-[15px] font-semibold transition ${
                        sel ? "border-forest bg-forest text-white shadow-lg" : "border-forest/10 bg-ivory text-forest hover:border-sage hover:bg-white"
                      }`}
                    >
                      {Icon && <Icon className={`h-5 w-5 shrink-0 ${sel ? "text-sand" : "text-sage"}`} aria-hidden />}
                      <span className="flex-1">{o}</span>
                      <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border ${sel ? "border-sand bg-sand text-forest" : "border-forest/25"}`}>
                        {sel && <Check className="h-3 w-3" aria-hidden />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            <motion.div key="summary" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
              <p className="eyebrow text-sage">Step 8 · Your project summary</p>
              <h2 className="mt-3 text-3xl font-extrabold text-forest sm:text-4xl">Here&apos;s your outdoor vision.</h2>
              <dl className="mt-8 grid gap-3 sm:grid-cols-2">
                {questions.map((qq, i) => (
                  <div key={qq.key} className="flex items-start justify-between gap-3 rounded-2xl bg-ivory p-4">
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-charcoal/50">{qq.sub.split("·")[1]?.trim() || qq.key}</dt>
                      <dd className="mt-1 font-semibold text-forest">{Array.isArray(a[qq.key]) ? (a[qq.key] as string[]).join(", ") : (a[qq.key] as string)}</dd>
                    </div>
                    <button type="button" onClick={() => setStep(i)} className="no-print grid h-8 w-8 shrink-0 place-items-center rounded-full text-forest/60 hover:bg-white hover:text-forest" aria-label={`Edit ${qq.sub}`}>
                      <Edit3 className="h-4 w-4" aria-hidden />
                    </button>
                  </div>
                ))}
              </dl>
              <div className="mt-6 rounded-2xl border border-sand/60 bg-sand/10 p-5">
                <p className="font-display font-bold text-forest">Recommended next step: an on-site consultation</p>
                <p className="mt-1 text-sm text-charcoal/70">
                  Your selected budget is <strong>{a.budget}</strong>. Pricing depends on your property, so we&apos;ll review options with you in person and provide a detailed proposal.
                </p>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-charcoal/55">{ESTIMATE_DISCLAIMER}</p>
              <div className="no-print mt-8 flex flex-wrap gap-2">
                <Link href="/estimate?plan=1" onClick={savePlan} className="btn btn-primary"><Send className="h-4 w-4" aria-hidden /> Submit Project Inquiry</Link>
                <Link href="/estimate?plan=1" onClick={savePlan} className="btn btn-dark">Request In-Person Estimate</Link>
                <button type="button" onClick={copy} className="btn btn-ghost-dark"><ClipboardCopy className="h-4 w-4" aria-hidden /> {copied ? "Copied!" : "Copy Summary"}</button>
                <button type="button" onClick={() => window.print()} className="btn btn-ghost-dark"><Printer className="h-4 w-4" aria-hidden /> Print / Save PDF</button>
              </div>
              <p className="no-print mt-3 text-xs text-charcoal/55">You can upload inspiration photos on the next screen.</p>
            </motion.div>
          )}
        </AnimatePresence>

        {!isSummary && (
          <div className="mt-10 flex items-center justify-between border-t border-forest/10 pt-6">
            <button type="button" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className="btn btn-ghost-dark">
              <ArrowLeft className="h-4 w-4" aria-hidden /> Back
            </button>
            <button type="button" onClick={() => setStep((s) => s + 1)} disabled={!canNext} className="btn btn-dark">
              {step === questions.length - 1 ? "See Summary" : "Next"} <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
        )}
      </div>

      {/* live summary */}
      <aside className="no-print h-fit rounded-3xl bg-forest p-7 text-white lg:sticky lg:top-28">
        <p className="eyebrow text-sand">Live project summary</p>
        <ul className="mt-5 space-y-3 text-sm">
          {questions.map((qq) => {
            const v = a[qq.key];
            const s = Array.isArray(v) ? v.join(", ") : v;
            return (
              <li key={qq.key} className="flex gap-3">
                <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${s ? "bg-lime" : "bg-white/20"}`} />
                <span>
                  <span className="block text-[11px] uppercase tracking-wider text-white/45">{qq.sub.split("·")[1]?.trim()}</span>
                  <span className={s ? "text-white" : "text-white/35"}>{s || "Not selected"}</span>
                </span>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 border-t border-white/10 pt-5 text-xs text-white/55">
          Prefer to talk? Call <a href={site.phoneHref} className="font-semibold text-sand">{site.phone}</a>
        </p>
      </aside>

      {/* print version */}
      <div className="print-only">
        <h1>Apex Landscaping — Project Summary</h1>
        <pre style={{ whiteSpace: "pre-wrap", fontFamily: "inherit" }}>{summaryText}</pre>
        <p>{ESTIMATE_DISCLAIMER}</p>
        <p>{site.phone} · {site.email}</p>
      </div>
    </div>
  );
}
