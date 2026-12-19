"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { reviews, type Review } from "@/data/content";
import { site } from "@/lib/site";
import { Stars } from "./ui";
import { FacebookIcon, YelpIcon } from "./icons";

export function GoogleBadge({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`inline-flex items-center gap-4 rounded-2xl px-5 py-4 ${dark ? "bg-white/5 ring-1 ring-white/10" : "bg-white shadow-sm ring-1 ring-forest/10"}`}>
      <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden>
        <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
        <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
        <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
        <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
      </svg>
      <div>
        <div className="flex items-center gap-2">
          <span className={`font-display text-2xl font-extrabold ${dark ? "text-white" : "text-forest"}`}>{site.google.rating.toFixed(1)}</span>
          <Stars />
        </div>
        <p className={`text-xs ${dark ? "text-white/60" : "text-charcoal/60"}`}>Based on {site.google.count} Google reviews</p>
      </div>
    </div>
  );
}

export function ReviewCard({ r }: { r: Review }) {
  return (
    <figure className="card flex h-full flex-col p-7">
      <div className="flex items-center justify-between">
        <Stars n={r.rating} />
        <Quote className="h-7 w-7 text-sand/50" aria-hidden />
      </div>
      {r.quote ? (
        <blockquote className="mt-5 flex-1 font-serif text-xl italic leading-snug text-forest">&ldquo;{r.quote}&rdquo;</blockquote>
      ) : (
        <div className="mt-5 flex-1">
          <p className="text-[15px] leading-relaxed text-charcoal/80">{r.summary}</p>
          <p className="mt-2 text-[11px] uppercase tracking-wider text-charcoal/45">Summary of Google review · full text on Google</p>
        </div>
      )}
      <div className="mt-6 flex flex-wrap gap-1.5">
        {r.tags.map((t) => (
          <span key={t} className="rounded-full bg-ivory-2 px-2.5 py-1 text-[11px] font-semibold text-forest/70">{t}</span>
        ))}
      </div>
      <figcaption className="mt-5 flex items-center gap-3 border-t border-forest/10 pt-5">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-forest font-display font-bold text-sand">{r.name[0]}</span>
        <span>
          <span className="block font-display font-bold text-forest">{r.name}</span>
          <span className="text-xs text-charcoal/55">Verified {r.source} review</span>
        </span>
      </figcaption>
    </figure>
  );
}

export function ReviewCarousel() {
  const [i, setI] = useState(0);
  const n = reviews.length;
  const r = reviews[i];
  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.35 }}>
          <ReviewCard r={r} />
        </motion.div>
      </AnimatePresence>
      <div className="mt-5 flex items-center justify-between">
        <div className="flex gap-1.5" role="tablist" aria-label="Choose review">
          {reviews.map((rv, k) => (
            <button key={rv.name} role="tab" aria-selected={k === i} aria-label={`Review from ${rv.name}`} onClick={() => setI(k)} className={`h-2 rounded-full transition-all ${k === i ? "w-8 bg-forest" : "w-2 bg-forest/25"}`} />
          ))}
        </div>
        <div className="flex gap-2">
          <button onClick={() => setI((i - 1 + n) % n)} className="grid h-11 w-11 place-items-center rounded-full border border-forest/20 text-forest hover:bg-forest hover:text-white" aria-label="Previous review">
            <ChevronLeft className="h-5 w-5" aria-hidden />
          </button>
          <button onClick={() => setI((i + 1) % n)} className="grid h-11 w-11 place-items-center rounded-full border border-forest/20 text-forest hover:bg-forest hover:text-white" aria-label="Next review">
            <ChevronRight className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}

export function ReviewLinks() {
  return (
    <div className="flex flex-wrap gap-2">
      <a href={site.google.reviewsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark !py-2.5">Read Reviews on Google</a>
      {site.google.writeReviewUrl ? (
        <a href={site.google.writeReviewUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-dark !py-2.5">Leave a Google Review</a>
      ) : (
        <span className="btn btn-ghost-dark pointer-events-none !py-2.5 opacity-60" title="Google review link pending verification">
          Leave a Google Review · coming soon
        </span>
      )}
      <a href={site.social.yelp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-dark !py-2.5"><YelpIcon className="h-4 w-4" /> Yelp</a>
      <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-dark !py-2.5"><FacebookIcon className="h-4 w-4" /> Facebook</a>
    </div>
  );
}
