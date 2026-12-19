"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";

export function FAQ({ items, dark = false }: { items: { q: string; a: string }[]; dark?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  return (
    <div className={`divide-y ${dark ? "divide-white/10" : "divide-forest/10"}`}>
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${id}-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className={`flex w-full items-center justify-between gap-6 py-5 text-left font-display text-[17px] font-bold ${dark ? "text-white" : "text-forest"}`}
              >
                {f.q}
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition duration-300 ${isOpen ? "rotate-45 bg-sand text-forest" : dark ? "bg-white/10" : "bg-forest/5"}`}>
                  <Plus className="h-4 w-4" aria-hidden />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${id}-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className={`max-w-3xl pb-6 leading-relaxed ${dark ? "text-white/70" : "text-charcoal/75"}`}>{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function ShowMore({ children, href, label }: { children?: React.ReactNode; href: string; label: string }) {
  return (
    <div className="mt-12 flex flex-col items-center gap-3 text-center">
      {children}
      <Link href={href} className="btn btn-dark group">
        {label} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
      </Link>
    </div>
  );
}
