"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import Link from "next/link";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const KEY = "apex-consent";

/** Loads Google Analytics only when an ID is configured AND the visitor accepts. */
export default function ConsentAnalytics() {
  const [consent, setConsent] = useState<"granted" | "denied" | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const v = localStorage.getItem(KEY);
      if (v === "granted" || v === "denied") setConsent(v);
    } catch {}
    setReady(true);
  }, []);

  const choose = (v: "granted" | "denied") => {
    setConsent(v);
    try {
      localStorage.setItem(KEY, v);
    } catch {}
  };

  if (!GA_ID) return null;

  return (
    <>
      {consent === "granted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
          </Script>
        </>
      )}
      {ready && consent === null && (
        <div role="dialog" aria-label="Cookie preferences" className="no-print fixed inset-x-3 bottom-20 z-[70] mx-auto max-w-xl rounded-2xl bg-white p-5 text-sm shadow-2xl ring-1 ring-forest/10 md:bottom-6">
          <p className="text-charcoal/80">
            We use optional analytics cookies to understand how visitors use our site. See our{" "}
            <Link href="/privacy-policy" className="font-semibold text-forest underline">Privacy Policy</Link>.
          </p>
          <div className="mt-4 flex gap-2">
            <button onClick={() => choose("denied")} className="btn btn-ghost-dark !py-2">Decline</button>
            <button onClick={() => choose("granted")} className="btn btn-dark !py-2">Accept</button>
          </div>
        </div>
      )}
    </>
  );
}
