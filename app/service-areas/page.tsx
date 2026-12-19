import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ServiceAreaExplorer from "@/components/ServiceAreaMap";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { areas } from "@/data/content";

export const metadata: Metadata = {
  title: "Service Areas — Reno, Sparks, Carson City & Tahoe",
  description: "Apex Landscaping serves Reno, North Valleys, Sparks, Spanish Springs, Verdi, Carson City, Dayton and Incline Village. Check your ZIP code.",
  alternates: { canonical: "/service-areas" },
};

export default function AreasPage() {
  return (
    <>
      <PageHero eyebrow="Service areas" title="Proudly Serving Northern Nevada" text="Based in Reno's North Valleys, serving communities from Spanish Springs to Carson City and Lake Tahoe." image="/images/projects/neighborhood-aerial.webp" crumbs={[{ name: "Service Areas", href: "/service-areas" }]} />
      <section className="py-20 sm:py-24"><div className="container-x"><ServiceAreaExplorer /></div></section>
      <section className="bg-ivory-2 py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Communities" title="Find your area" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {areas.map((a) => (
              <Link key={a.slug} href={`/service-areas/${a.slug}`} className="group card flex flex-col p-6 transition hover:-translate-y-1">
                <span className="font-display text-xl font-extrabold text-forest">{a.name}</span>
                <span className="mt-2 flex-1 text-sm text-charcoal/65">{a.intro.slice(0, 110)}…</span>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-sage group-hover:text-forest">Landscaping in {a.name} <ArrowRight className="h-4 w-4" aria-hidden /></span>
              </Link>
            ))}
          </div>
          <p className="mt-8 text-center text-charcoal/65">Outside these areas? <Link href="/contact" className="font-semibold text-forest underline">Contact us</Link> — we may still be able to help.</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
