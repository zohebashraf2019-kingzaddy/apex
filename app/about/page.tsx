import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Award, Layers3, MapPinned, MessageCircle } from "lucide-react";
import { ProcessSteps, Stats } from "@/components/blocks";
import { CtaBand, PageHero, PendingNote, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/motion";

export const metadata: Metadata = {
  title: "About Us — Family-Owned Reno Landscapers",
  description: "Apex Landscaping LLC is a family-owned landscaping and outdoor construction company in Reno, NV with over 20 years of experience. Licensed and insured.",
  alternates: { canonical: "/about" },
};

const values = [
  { i: Award, t: "Quality craftsmanship", d: "Proper base prep, clean lines and careful finishing on every job — big or small." },
  { i: Layers3, t: "Comprehensive solutions", d: "Design, construction, irrigation and maintenance under one roof." },
  { i: MessageCircle, t: "Reliable communication", d: "Clear scheduling, follow-up and a team that answers the phone." },
  { i: MapPinned, t: "Local expertise", d: "Plants, materials and methods suited to Northern Nevada's climate." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About us" title="Built on Experience. Driven by Craftsmanship." text="Family-owned. Licensed and insured. Serving Reno and Northern Nevada with more than 20 years of landscaping experience." image="/images/projects/paver-patio-mountain-view.webp" crumbs={[{ name: "About Us", href: "/about" }]} />
      <section className="py-20 sm:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Our story" title="A family business, rooted in Northern Nevada." />
            <Reveal delay={0.1} className="prose-apex mt-6 text-lg">
              <p>Apex Landscaping LLC is a family-owned landscaping and outdoor construction company serving Reno and surrounding Northern Nevada communities.</p>
              <p>With over 20 years of experience, our team specializes in creating beautiful, functional and lasting outdoor environments. From complete backyard transformations to routine property maintenance, we approach every project with attention to detail, quality craftsmanship and dependable service.</p>
              <p><strong>Our mission</strong> is to help homeowners and businesses maximize the beauty, functionality and enjoyment of their outdoor spaces.</p>
            </Reveal>
          </div>
          <Reveal className="grid grid-cols-2 gap-4">
            <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-3xl"><Image src="/images/projects/artificial-turf-paver-border.webp" alt="Artificial turf and paver border installed by Apex" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" /></div>
            <div className="relative aspect-square overflow-hidden rounded-3xl"><Image src="/images/projects/maintenance-trailer.webp" alt="Apex Landscaping equipment trailer" fill sizes="25vw" className="object-cover" /></div>
            <div className="relative aspect-square overflow-hidden rounded-3xl"><Image src="/images/projects/desert-xeriscape-sign.webp" alt="Apex Landscaping yard sign at a finished desert landscape" fill sizes="25vw" className="object-cover" /></div>
          </Reveal>
        </div>
        <div className="container-x mt-20"><Stats /></div>
      </section>

      <section id="team" className="scroll-mt-24 bg-ivory-2 py-20 sm:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <Image src="/images/projects/turf-install-drone.webp" alt="Apex Landscaping crew member on a finished artificial turf project" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
          <div>
            <SectionHeading eyebrow="Meet our team" title="Led by Roy — and a crew that cares." serifWord="a crew that cares." />
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg leading-relaxed text-charcoal/75">Owner Roy leads every project with the same standard he&apos;s held for over two decades: show up, communicate clearly and build it right. Customers regularly mention Roy and the crew by name in their reviews for being reliable, professional and on time.</p>
              <PendingNote>Owner and crew portraits will be added once team photography is provided and approved.</PendingNote>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/estimate" className="btn btn-dark">Work With Us</Link>
                <Link href="/join-our-team" className="btn btn-ghost-dark">Join Our Team</Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading center eyebrow="Our values" title="What we stand for" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ i: I, t, d }, k) => (
              <Reveal key={t} delay={k * 0.08}>
                <div className="card h-full p-7">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest text-sand"><I className="h-6 w-6" aria-hidden /></span>
                  <h3 className="mt-5 text-lg font-bold text-forest">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <ProcessSteps />
      <CtaBand />
    </>
  );
}
