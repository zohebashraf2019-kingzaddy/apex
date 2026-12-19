"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { serviceGroups, getService } from "@/data/services";
import ServiceCard from "./ServiceCard";

export default function ServiceTabs() {
  const [g, setG] = useState(0);
  const group = serviceGroups[g];
  return (
    <div>
      <div role="tablist" aria-label="Service categories" className="flex flex-wrap gap-2">
        {serviceGroups.map((x, i) => (
          <button
            key={x.name}
            role="tab"
            aria-selected={g === i}
            onClick={() => setG(i)}
            className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${g === i ? "bg-forest text-ivory" : "bg-white text-forest ring-1 ring-forest/10 hover:ring-forest/40"}`}
          >
            {x.name} <span className="ml-1 text-xs opacity-60">{x.slugs.length}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={g}
          role="tabpanel"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35 }}
          className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {group.slugs.map((s, i) => (
            <div key={s} className={i === 0 && group.slugs.length > 3 ? "sm:col-span-2" : ""}>
              <ServiceCard service={getService(s)!} size={i === 0 ? "lg" : "md"} />
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
