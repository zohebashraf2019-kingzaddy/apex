import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, HardHat, Leaf, Shovel, Sprout, Truck, Users } from "lucide-react";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers — Join Our Landscaping Team",
  description: "Apply to join Apex Landscaping LLC in Reno, NV. We're looking for hardworking people for landscape construction, hardscaping, irrigation and maintenance crews.",
  alternates: { canonical: "/join-our-team" },
};

export default function CareersPage() {
  const roles = [
    { i: Shovel, t: "Landscape & hardscape crew", d: "Pavers, rock, turf, grading and installation work." },
    { i: Sprout, t: "Maintenance & lawn care", d: "Mowing, cleanups, aeration and seasonal care routes." },
    { i: Leaf, t: "Irrigation", d: "Sprinkler and drip installation and repair." },
    { i: Truck, t: "Equipment & snow services", d: "Operating equipment and winter snow & ice removal." },
  ];
  return (
    <>
      <PageHero eyebrow="Careers" title="Build Northern Nevada's best landscapes with us." text="Apex Landscaping is a growing, family-owned team. If you take pride in your work and like being outdoors, we'd like to hear from you." image="/images/projects/turf-install-aerial.webp" crumbs={[{ name: "Join Our Team", href: "/join-our-team" }]}>
        <a href={site.careers.applicationUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Apply Now <ArrowUpRight className="h-4 w-4" aria-hidden /></a>
      </PageHero>
      <section className="py-20 sm:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Why Apex" title="Good work, done right, with a team that has your back." serifWord="has your back." />
            <ul className="mt-8 space-y-4 text-lg text-charcoal/75">
              <li className="flex gap-3"><Users className="mt-1 h-5 w-5 shrink-0 text-sage" aria-hidden /> Family-owned company with 20+ years of experience</li>
              <li className="flex gap-3"><HardHat className="mt-1 h-5 w-5 shrink-0 text-sage" aria-hidden /> Professional, well-maintained equipment</li>
              <li className="flex gap-3"><Leaf className="mt-1 h-5 w-5 shrink-0 text-sage" aria-hidden /> Learn across design, build and maintenance work</li>
            </ul>
          </div>
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Image src="/images/projects/maintenance-trailer.webp" alt="Apex Landscaping equipment trailer" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </Reveal>
        </div>
      </section>
      <section className="bg-ivory-2 py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Areas of work" title="Where you could fit in" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {roles.map(({ i: I, t, d }) => (
              <div key={t} className="card p-7">
                <I className="h-7 w-7 text-sage" aria-hidden />
                <h3 className="mt-4 text-lg font-bold text-forest">{t}</h3>
                <p className="mt-2 text-sm text-charcoal/70">{d}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 rounded-3xl bg-forest p-8 text-center text-white sm:p-12">
            <h2 className="text-3xl font-extrabold">Ready to apply?</h2>
            <p className="mx-auto mt-3 max-w-xl text-white/70">Fill out our employment application — it only takes a few minutes. Openings vary by season.</p>
            <a href={site.careers.applicationUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-7">Open Employment Application <ArrowUpRight className="h-4 w-4" aria-hidden /></a>
            <p className="mt-4 text-xs text-white/50">Opens the Apex Landscaping application in a new tab. Questions? Call {site.phone}.</p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
