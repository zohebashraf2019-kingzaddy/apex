"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, ClipboardList, LogIn, Menu, Phone, X } from "lucide-react";
import { nav, site } from "@/lib/site";
import { serviceGroups, getService } from "@/data/services";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMega(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setMega(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || mega;
  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMega(true);
  };
  const closeMega = () => {
    closeTimer.current = setTimeout(() => setMega(false), 160);
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-sand focus:px-4 focus:py-2 focus:font-bold focus:text-forest">
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          solid ? "bg-forest/95 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md" : "bg-gradient-to-b from-black/45 to-transparent"
        }`}
      >
        {/* utility bar */}
        <div className={`hidden border-b border-white/10 text-[12px] text-white/70 transition-all lg:block ${scrolled ? "h-0 overflow-hidden opacity-0" : "h-9 opacity-100"}`}>
          <div className="container-x flex h-9 items-center justify-between">
            <p>Family-owned · Licensed &amp; Insured · Serving Reno &amp; Northern Nevada</p>
            <div className="flex items-center gap-5">
              <Link href="/join-our-team" className="hover:text-white">Careers</Link>
              <a href={site.jobber.clientHub} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-white">
                <LogIn className="h-3.5 w-3.5" aria-hidden /> Client Login
              </a>
              <a href={site.phoneHref} className="inline-flex items-center gap-1.5 font-semibold text-sand hover:text-white">
                <Phone className="h-3.5 w-3.5" aria-hidden /> {site.phone}
              </a>
            </div>
          </div>
        </div>

        <div className="container-x flex h-[76px] items-center justify-between gap-4">
          <Link href="/" className="relative flex shrink-0 items-center gap-3" aria-label="Apex Landscaping LLC — home">
            <Image src="/images/brand/apex-logo-sm.png" alt="Apex Landscaping" width={86} height={56} priority className="h-12 w-auto drop-shadow" />
            <span className="hidden flex-col leading-none text-white sm:flex xl:hidden 2xl:flex">
              <span className="font-display text-[15px] font-extrabold tracking-wide">APEX LANDSCAPING</span>
              <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-sand">Design · Build · Maintain</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-0.5">
              {nav.map((item) =>
                "mega" in item && item.mega ? (
                  <li key={item.href} onMouseEnter={openMega} onMouseLeave={closeMega}>
                    <button
                      type="button"
                      aria-expanded={mega}
                      aria-controls="mega-menu"
                      onClick={() => setMega((m) => !m)}
                      className={`flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-[13.5px] font-semibold transition ${isActive(item.href) || mega ? "text-sand" : "text-white/90 hover:text-white"}`}
                    >
                      {item.label}
                      <ChevronDown className={`h-3.5 w-3.5 transition ${mega ? "rotate-180" : ""}`} aria-hidden />
                    </button>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`whitespace-nowrap rounded-full px-2.5 py-2 text-[13.5px] font-semibold transition ${isActive(item.href) ? "text-sand" : "text-white/90 hover:text-white"}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a href={site.phoneHref} className="btn btn-ghost-light hidden !px-4 !py-2.5 md:inline-flex xl:hidden 2xl:inline-flex" aria-label={`Call ${site.phone}`}>
              <Phone className="h-4 w-4" aria-hidden /> <span className="hidden 2xl:inline">{site.phone}</span>
            </a>
            <Link href="/estimate" className="btn btn-primary hidden whitespace-nowrap !py-2.5 sm:inline-flex">
              Get a Free Estimate
            </Link>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/25 text-white xl:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <Menu className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>

        {/* Mega menu */}
        <AnimatePresence>
          {mega && (
            <motion.div
              id="mega-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              onMouseEnter={openMega}
              onMouseLeave={closeMega}
              className="absolute inset-x-0 top-full hidden border-t border-white/10 bg-forest/98 pb-10 pt-8 shadow-2xl xl:block"
            >
              <div className="container-x grid grid-cols-[1fr_1fr_1fr_1.1fr] gap-10">
                {serviceGroups.map((g) => (
                  <div key={g.name}>
                    <p className="eyebrow text-sand">{g.name}</p>
                    <p className="mt-1 text-xs text-white/50">{g.text}</p>
                    <ul className="mt-5 space-y-1">
                      {g.slugs.map((s) => {
                        const svc = getService(s)!;
                        return (
                          <li key={s}>
                            <Link href={`/services/${s}`} className="group flex items-center justify-between rounded-lg px-2 py-1.5 text-[14px] text-white/85 transition hover:bg-white/5 hover:text-white">
                              {svc.name}
                              <ArrowRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" aria-hidden />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
                <div className="relative overflow-hidden rounded-2xl">
                  <Image src="/images/projects/curved-paver-walkway.webp" alt="" fill sizes="320px" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/50 to-transparent" />
                  <div className="relative flex h-full min-h-60 flex-col justify-end p-6">
                    <p className="font-display text-xl font-bold text-white">Not sure what you need?</p>
                    <p className="mt-1 text-sm text-white/75">Plan your project step by step.</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <Link href="/estimator" className="btn btn-primary !px-4 !py-2 text-xs">Project Estimator</Link>
                      <Link href="/services" className="btn btn-ghost-light !px-4 !py-2 text-xs">View All Services</Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="container-x mt-6 flex gap-6 border-t border-white/10 pt-5 text-sm">
                <Link href="/residential-landscaping" className="text-white/80 hover:text-sand">Residential Landscaping →</Link>
                <Link href="/commercial-landscaping" className="text-white/80 hover:text-sand">Commercial Landscaping →</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[60] xl:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} aria-hidden />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col overflow-y-auto bg-forest text-white"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
                <Image src="/images/brand/apex-logo-sm.png" alt="Apex Landscaping" width={70} height={45} className="h-10 w-auto" />
                <button type="button" onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full border border-white/25" aria-label="Close menu">
                  <X className="h-5 w-5" aria-hidden />
                </button>
              </div>
              <nav aria-label="Mobile" className="flex-1 px-6 py-4">
                <ul className="divide-y divide-white/10">
                  {nav.map((item) => (
                    <li key={item.href}>
                      {"mega" in item && item.mega ? (
                        <details className="group py-3">
                          <summary className="flex cursor-pointer list-none items-center justify-between font-display text-lg font-bold">
                            Services <ChevronDown className="h-4 w-4 transition group-open:rotate-180" aria-hidden />
                          </summary>
                          <div className="mt-3 space-y-4 pl-1">
                            {serviceGroups.map((g) => (
                              <div key={g.name}>
                                <p className="eyebrow text-sand">{g.name}</p>
                                <ul className="mt-2 grid gap-1">
                                  {g.slugs.map((s) => (
                                    <li key={s}>
                                      <Link href={`/services/${s}`} className="block py-1 text-white/80">{getService(s)!.name}</Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                            <Link href="/services" className="inline-block text-sm font-semibold text-sand">View all services →</Link>
                          </div>
                        </details>
                      ) : (
                        <Link href={item.href} className={`block py-3 font-display text-lg font-bold ${isActive(item.href) ? "text-sand" : ""}`}>
                          {item.label}
                        </Link>
                      )}
                    </li>
                  ))}
                  <li><Link href="/join-our-team" className="block py-3 font-display text-lg font-bold">Join Our Team</Link></li>
                </ul>
              </nav>
              <div className="grid gap-3 border-t border-white/10 p-6">
                <Link href="/estimate" className="btn btn-primary w-full">Get a Free Estimate</Link>
                <a href={site.phoneHref} className="btn btn-ghost-light w-full"><Phone className="h-4 w-4" aria-hidden /> Call {site.phone}</a>
                <a href={site.jobber.clientHub} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light w-full"><LogIn className="h-4 w-4" aria-hidden /> Client Login</a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky mobile bottom bar */}
      <nav aria-label="Quick actions" className="no-print fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-white/10 bg-forest/97 pb-[env(safe-area-inset-bottom)] text-white backdrop-blur md:hidden">
        <a href={site.phoneHref} className="flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold">
          <Phone className="h-5 w-5 text-sand" aria-hidden /> Call
        </a>
        <Link href="/estimate" className="flex flex-col items-center gap-1 bg-sand py-2.5 text-[11px] font-bold text-forest">
          <ClipboardList className="h-5 w-5" aria-hidden /> Estimate
        </Link>
        <button type="button" onClick={() => setOpen(true)} className="flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold" aria-label="Open menu">
          <Menu className="h-5 w-5 text-sand" aria-hidden /> Menu
        </button>
      </nav>
    </>
  );
}
