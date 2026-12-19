"use client";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Expand, PlayCircle, X } from "lucide-react";
import { projectCategories, projects, type Project } from "@/data/content";

type Props = { limit?: number; filters?: boolean; items?: Project[]; variant?: "masonry" | "bento" };

export default function ProjectGallery({ limit, filters = true, items, variant = "masonry" }: Props) {
  const [cat, setCat] = useState<(typeof projectCategories)[number]>("All Projects");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const source = items ?? projects;

  const list = useMemo(() => {
    const f = cat === "All Projects" ? source : source.filter((p) => p.categories.includes(cat as never));
    return limit ? f.slice(0, limit) : f;
  }, [cat, limit, source]);

  const counts = useMemo(
    () =>
      Object.fromEntries(
        projectCategories.map((c) => [c, c === "All Projects" ? source.length : source.filter((p) => p.categories.includes(c as never)).length])
      ),
    [source]
  );

  return (
    <div>
      {filters && (
        <div role="tablist" aria-label="Filter projects" className="-mx-5 mb-10 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
          {projectCategories.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              onClick={() => setCat(c)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                cat === c ? "bg-forest text-ivory" : "bg-white text-forest ring-1 ring-forest/10 hover:ring-forest/40"
              }`}
            >
              {c} <span className="ml-1 text-xs opacity-60">{counts[c]}</span>
            </button>
          ))}
        </div>
      )}

      {list.length === 0 ? (
        <div className="card p-10 text-center">
          <p className="font-display text-xl font-bold text-forest">Projects coming soon</p>
          <p className="mt-2 text-charcoal/70">We&apos;re adding new {cat.toLowerCase()} projects. Ask us for examples during your consultation.</p>
        </div>
      ) : variant === "bento" ? (
        <div className="grid auto-rows-[220px] grid-cols-2 gap-4 lg:auto-rows-[260px] lg:grid-cols-4 lg:gap-5">
          {list.map((p, i) => (
            <figure key={p.slug} className={`group relative overflow-hidden rounded-3xl bg-forest ${i === 0 ? "col-span-2 row-span-2" : ""}`}>
              <button type="button" onClick={() => setLightbox(i)} className="absolute inset-0 z-0" aria-label={`View ${p.title} larger`}>
                <Image src={p.cover} alt={p.gallery[0]?.alt ?? p.title} fill sizes={i === 0 ? "(min-width:1024px) 50vw, 100vw" : "(min-width:1024px) 25vw, 50vw"} className="object-cover transition duration-[1200ms] group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/10 to-transparent" />
              </button>
              {p.before && <span className="absolute left-4 top-4 rounded-full bg-sand px-2.5 py-1 text-[11px] font-bold text-forest">Before &amp; After</span>}
              {p.video && !p.before && <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur"><PlayCircle className="h-3.5 w-3.5" aria-hidden /> Video</span>}
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-sand">{p.categories[0]}</p>
                <p className={`mt-1 font-display font-bold leading-snug ${i === 0 ? "text-xl sm:text-2xl" : "text-sm sm:text-base"}`}>{p.title}</p>
                <Link href={`/projects/${p.slug}`} className="pointer-events-auto mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-white/85 hover:text-sand sm:text-sm">
                  Details <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <motion.div layout className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.figure
                layout
                key={p.slug}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                className="group relative break-inside-avoid overflow-hidden rounded-3xl bg-forest"
              >
                <button type="button" onClick={() => setLightbox(i)} className="relative block w-full text-left" aria-label={`View ${p.title} larger`}>
                  <div className={`relative w-full ${p.tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
                    <Image src={p.cover} alt={p.gallery[0]?.alt ?? p.title} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-[1200ms] group-hover:scale-105" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/10 to-transparent opacity-80 transition group-hover:opacity-100" />
                  <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur transition group-hover:opacity-100">
                    <Expand className="h-4 w-4" aria-hidden />
                  </span>
                  {p.video && (
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
                      <PlayCircle className="h-3.5 w-3.5" aria-hidden /> Video
                    </span>
                  )}
                  {p.before && (
                    <span className="absolute left-4 top-4 rounded-full bg-sand px-2.5 py-1 text-[11px] font-bold text-forest">Before &amp; After</span>
                  )}
                </button>
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-sand">{p.categories[0]}</p>
                  <p className="mt-1 font-display text-lg font-bold leading-snug">{p.title}</p>
                  <Link href={`/projects/${p.slug}`} className="pointer-events-auto mt-2 inline-flex items-center gap-1 text-sm font-semibold text-white/85 hover:text-sand">
                    Project details <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      <Lightbox items={list} index={lightbox} onClose={() => setLightbox(null)} onIndex={setLightbox} />
    </div>
  );
}

export function Lightbox({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: { cover?: string; src?: string; title?: string; alt?: string; slug?: string }[] | Project[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const n = items.length;
  const go = useCallback((d: number) => index !== null && onIndex((index + d + n) % n), [index, n, onIndex]);

  useEffect(() => {
    if (index === null) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, go, onClose]);

  const it = index !== null ? (items[index] as Record<string, unknown>) : null;
  const src = it ? ((it.cover as string) ?? (it.src as string)) : "";
  const title = it ? ((it.title as string) ?? (it.alt as string)) : "";

  return (
    <AnimatePresence>
      {it && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <button ref={closeRef} onClick={onClose} className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Close">
            <X className="h-5 w-5" aria-hidden />
          </button>
          {n > 1 && (
            <>
              <button onClick={(e) => { e.stopPropagation(); go(-1); }} className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Previous image">
                <ChevronLeft className="h-6 w-6" aria-hidden />
              </button>
              <button onClick={(e) => { e.stopPropagation(); go(1); }} className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Next image">
                <ChevronRight className="h-6 w-6" aria-hidden />
              </button>
            </>
          )}
          <motion.figure key={src} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="relative flex max-h-full flex-col items-center" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={title} className="max-h-[80vh] w-auto max-w-[92vw] rounded-2xl object-contain" />
            <figcaption className="mt-4 flex items-center gap-4 text-sm text-white/80">
              <span>{title}</span>
              {typeof it.slug === "string" && (
                <Link href={`/projects/${it.slug}`} className="font-semibold text-sand hover:text-white">View project →</Link>
              )}
              <span className="text-white/40">{(index ?? 0) + 1} / {n}</span>
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
