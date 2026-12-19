import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { serviceGroups, getService } from "@/data/services";

export const metadata: Metadata = {
  title: "Landscaping Services in Reno, NV",
  description: "Explore all 14 Apex Landscaping services: landscape design, pavers & hardscaping, artificial turf, irrigation, decorative rock, lawn care, maintenance and more in Reno & Northern Nevada.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything your outdoor space needs — from one team."
        text="Design, build and maintain. Explore our complete range of landscaping, hardscaping and property care services."
        image="/images/projects/paver-patio-mountain-view.webp"
        crumbs={[{ name: "Services", href: "/services" }]}
      >
        <Link href="/estimate" className="btn btn-primary">Get a Free Estimate</Link>
        <Link href="/estimator" className="btn btn-ghost-light">Plan Your Project</Link>
      </PageHero>
      {serviceGroups.map((g, gi) => (
        <section key={g.name} className={`py-20 sm:py-24 ${gi % 2 ? "bg-ivory-2" : ""}`}>
          <div className="container-x">
            <SectionHeading eyebrow={`0${gi + 1} — ${g.text}`} title={g.name} />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {g.slugs.map((s) => <ServiceCard key={s} service={getService(s)!} />)}
            </div>
          </div>
        </section>
      ))}
      <section className="pb-24">
        <div className="container-x grid gap-5 md:grid-cols-2">
          {[
            { h: "/residential-landscaping", t: "Residential Landscaping", d: "Backyards, curb appeal and family-friendly outdoor living." },
            { h: "/commercial-landscaping", t: "Commercial Landscaping", d: "Professional property care, irrigation and improvements." },
          ].map((x) => (
            <Link key={x.h} href={x.h} className="group flex items-center justify-between rounded-3xl bg-forest p-8 text-white">
              <span><span className="block font-display text-2xl font-extrabold">{x.t}</span><span className="mt-1 block text-white/65">{x.d}</span></span>
              <ArrowRight className="h-6 w-6 text-sand transition group-hover:translate-x-1" aria-hidden />
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
