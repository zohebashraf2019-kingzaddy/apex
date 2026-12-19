"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, BadgeCheck, CalendarClock, Home, Building2, Pause, Play, Star } from "lucide-react";
import { site } from "@/lib/site";

const trust = [
  { icon: CalendarClock, label: "20+ Years of Experience" },
  { icon: BadgeCheck, label: "Licensed & Insured" },
  { icon: Home, label: "Family-Owned" },
  { icon: Building2, label: "Residential & Commercial" },
  { icon: Star, label: "5-Star Google Rating" },
];

export default function HomeHero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  useEffect(() => {
    if (reduce && videoRef.current) {
      videoRef.current.pause();
      setPlaying(false);
    }
  }, [reduce]);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const fade = (d: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: reduce ? { duration: 0 } : { duration: 0.9, delay: d, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section ref={ref} className="grain relative isolate flex min-h-[100svh] items-end overflow-hidden bg-forest pb-10 pt-40 text-white">
      <motion.div style={reduce ? undefined : { y }} className="absolute inset-0 -z-20">
        <Image src="/images/concept/hero-poster.webp" alt="" fill priority sizes="100vw" className="object-cover" />
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          src="/videos/apex-commercial.mp4"
          poster="/images/concept/hero-poster.webp"
          autoPlay={!reduce}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest via-forest/55 to-black/30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest/85 via-forest/35 to-transparent" />

      <div className="container-x">
        <motion.p {...fade(0.1)} className="eyebrow flex items-center gap-3 text-sand">
          <span className="h-px w-10 bg-sand" /> Northern Nevada&apos;s Landscaping Professionals
        </motion.p>
        <motion.h1 {...fade(0.2)} className="mt-6 max-w-5xl text-[2.7rem] font-extrabold leading-[0.98] sm:text-6xl lg:text-[5.6rem]">
          Exceptional Landscapes.{" "}
          <span className="font-serif font-medium italic text-sand-light">Built to Last.</span>
        </motion.h1>
        <motion.p {...fade(0.35)} className="mt-7 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">
          From custom landscape design and luxury outdoor living spaces to reliable lawn care and maintenance, Apex Landscaping brings your outdoor vision to life.
        </motion.p>
        <motion.div {...fade(0.5)} className="mt-10 flex flex-wrap gap-3">
          <Link href="/estimate" className="btn btn-primary !px-7 !py-4 text-[15px]">
            Get a Free Estimate <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link href="/projects" className="btn btn-ghost-light !px-7 !py-4 text-[15px]">
            Explore Our Projects
          </Link>
        </motion.div>

        <motion.ul {...fade(0.7)} className="mt-16 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/15 pt-7 sm:grid-cols-3 lg:grid-cols-5">
          {trust.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2.5 text-[13px] font-semibold text-white/85">
              <Icon className="h-4.5 w-4.5 shrink-0 text-sand" aria-hidden /> {label}
            </li>
          ))}
        </motion.ul>

        <div className="mt-6 flex items-center justify-between text-[11px] text-white/50">
          <span>Hero film: promotional concept footage. See real Apex projects in our portfolio.</span>
          <button type="button" onClick={toggle} className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1.5 text-white/70 hover:text-white" aria-label={playing ? "Pause background video" : "Play background video"}>
            {playing ? <Pause className="h-3 w-3" aria-hidden /> : <Play className="h-3 w-3" aria-hidden />}
            {playing ? "Pause" : "Play"}
          </button>
        </div>
      </div>
      <span className="sr-only">{site.name}</span>
    </section>
  );
}
