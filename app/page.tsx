import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award, CalendarRange, Calculator, Layers3, MapPinned, MessageCircle, ShieldCheck, Wallet } from "lucide-react";
import HomeHero from "@/components/HomeHero";
import SeasonalPromo from "@/components/SeasonalPromo";
import ServiceTabs from "@/components/ServiceTabs";
import ProjectGallery from "@/components/ProjectGallery";
import BeforeAfter from "@/components/BeforeAfter";
import ServiceAreaExplorer from "@/components/ServiceAreaMap";
import { GoogleBadge, ReviewCard, ReviewLinks } from "@/components/Reviews";
import { FAQ, ShowMore } from "@/components/sections";
import { ExistingCustomers, ProcessSteps, Stats, VideoReels } from "@/components/blocks";
import { CtaBand, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { faqs, reviews } from "@/data/content";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <SeasonalPromo />

      {/* About */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="topo-bg absolute -right-40 top-0 h-full w-2/3 opacity-40" aria-hidden />
        <div className="container-x relative grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <Image src="/images/projects/curved-paver-walkway.webp" alt="Curved paver walkway through river rock, built by Apex Landscaping" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-8 -right-4 w-48 overflow-hidden rounded-3xl border-8 border-ivory shadow-2xl sm:-right-8 sm:w-60">
              <div className="relative aspect-square">
                <Image src="/images/projects/maintenance-trailer.webp" alt="Apex crew equipment trailer" fill sizes="240px" className="object-cover" />
              </div>
            </div>
            <div className="absolute -left-3 top-8 rounded-2xl bg-forest px-5 py-4 text-white shadow-xl sm:-left-8">
              <p className="font-display text-4xl font-extrabold text-sand">20+</p>
              <p className="text-xs uppercase tracking-widest text-white/70">Years experience</p>
            </div>
          </Reveal>
          <div>
            <SectionHeading eyebrow="About Apex Landscaping" title="Built on Experience. Driven by Craftsmanship." serifWord="Driven by Craftsmanship." />
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg leading-relaxed text-charcoal/75">
                Apex Landscaping LLC is a family-owned landscaping and outdoor construction company serving Reno and surrounding Northern Nevada communities.
              </p>
              <p className="mt-4 leading-relaxed text-charcoal/70">
                With over 20 years of experience, our team specializes in creating beautiful, functional and lasting outdoor environments. From complete backyard transformations to routine property maintenance, we approach every project with attention to detail, quality craftsmanship and dependable service.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  { i: Award, t: "Quality craftsmanship" },
                  { i: Layers3, t: "Comprehensive landscaping solutions" },
                  { i: MessageCircle, t: "Reliable communication" },
                  { i: MapPinned, t: "Local Northern Nevada expertise" },
                ].map(({ i: I, t }) => (
                  <li key={t} className="flex items-center gap-3 rounded-2xl bg-white p-4 font-semibold text-forest shadow-sm ring-1 ring-forest/5">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sage/15"><I className="h-5 w-5 text-forest" aria-hidden /></span>
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/about#team" className="btn btn-dark">Meet Our Team <ArrowRight className="h-4 w-4" aria-hidden /></Link>
                <Link href="/join-our-team" className="btn btn-ghost-dark">We&apos;re Hiring</Link>
              </div>
            </Reveal>
          </div>
        </div>
        <div className="container-x relative mt-24"><Stats /></div>
      </section>

      {/* Services */}
      <section className="bg-ivory-2 py-24 sm:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Our services" title="Complete landscaping, from the ground up." serifWord="from the ground up." text="Fourteen specialized services across design & build, green spaces and ongoing care — one team for your entire outdoor space." />
            <Link href="/services" className="btn btn-ghost-dark shrink-0">View All Services <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
          <div className="mt-12"><ServiceTabs /></div>
        </div>
      </section>

      {/* Before / after + reels */}
      <section className="py-24 sm:py-32">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <Reveal><BeforeAfter before="/images/projects/paver-walkway-before.webp" after="/images/projects/paver-walkway-after.webp" alt="side yard paver walkway transformation" /></Reveal>
          <div>
            <SectionHeading eyebrow="Real transformation" title="From dirt and gravel to a finished walkway." serifWord="finished walkway." />
            <Reveal delay={0.1}>
              <p className="mt-5 text-lg leading-relaxed text-charcoal/70">Drag the slider to see an actual Apex project: a muddy side yard rebuilt with a curved paver walkway and clean rock borders.</p>
              <Link href="/projects/side-yard-paver-walkway-transformation" className="btn btn-dark mt-8">See the Project <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            </Reveal>
          </div>
        </div>
        <div className="container-x mt-20"><VideoReels /></div>
      </section>

      {/* Gallery preview */}
      <section className="bg-ivory-2 py-24 sm:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Our projects" title="Real Projects. Remarkable Transformations." serifWord="Remarkable Transformations." />
            <p className="max-w-sm text-charcoal/65">Every photo below is genuine Apex Landscaping work from across Northern Nevada.</p>
          </div>
          <div className="mt-12"><ProjectGallery limit={5} filters={false} variant="bento" /></div>
          <ShowMore href="/projects" label="View All Projects">
            <p className="text-sm text-charcoal/55">More projects, filters and before-and-after comparisons in our full portfolio.</p>
          </ShowMore>
        </div>
      </section>

      {/* Tools */}
      <section className="py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading center eyebrow="Plan your project" title="Design Your Dream Outdoor Space" serifWord="Dream Outdoor Space" text="Two free planning tools to organize your ideas before we meet." />
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <Link href="/estimator" className="group relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[2rem] bg-forest p-8 text-white sm:p-10">
                <Image src="/images/projects/paver-patio-mountain-view.webp" alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover opacity-50 transition duration-1000 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/60 to-transparent" />
                <div className="relative">
                  <Calculator className="h-9 w-9 text-sand" aria-hidden />
                  <h3 className="mt-5 text-3xl font-extrabold">Project Estimator</h3>
                  <p className="mt-3 max-w-md text-white/75">Answer 7 quick questions — property, services, size, style, budget and timeline — and get a personalized project summary to send our team.</p>
                  <span className="btn btn-primary mt-7">Start Planning <ArrowRight className="h-4 w-4" aria-hidden /></span>
                </div>
              </Link>
            </Reveal>
            <Reveal delay={0.1}>
              <Link href="/estimator#visualizer" className="group relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[2rem] bg-sage p-8 text-white sm:p-10">
                <Image src="/images/projects/artificial-turf-paver-border.webp" alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover opacity-40 transition duration-1000 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/50 to-transparent" />
                <div className="relative">
                  <Layers3 className="h-9 w-9 text-sand" aria-hidden />
                  <h3 className="mt-5 text-3xl font-extrabold">Outdoor Space Visualizer</h3>
                  <p className="mt-3 max-w-md text-white/75">Toggle turf or grass, pavers or concrete, pergolas, fire pits, kitchens and more — then attach your concept to an estimate request.</p>
                  <span className="btn btn-ghost-light mt-7">Try the Visualizer <ArrowRight className="h-4 w-4" aria-hidden /></span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <ProcessSteps />

      {/* Reviews */}
      <section className="py-24 sm:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Customer reviews" title="Trusted by Homeowners Across Northern Nevada" serifWord="Northern Nevada" />
            <GoogleBadge />
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {reviews.slice(0, 3).map((r, i) => (
              <Reveal key={r.name} delay={i * 0.08}><ReviewCard r={r} /></Reveal>
            ))}
          </div>
          <ShowMore href="/reviews" label="Read More Reviews">
            <ReviewLinks />
          </ShowMore>
        </div>
      </section>

      {/* Service areas */}
      <section className="bg-ivory-2 py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="Service areas" title="Proudly Serving Northern Nevada" serifWord="Northern Nevada" text="Based in Reno's North Valleys and serving homes and businesses from Spanish Springs to Carson City and Lake Tahoe." />
          <div className="mt-12"><ServiceAreaExplorer /></div>
        </div>
      </section>

      {/* Financing teaser */}
      <section className="py-24">
        <div className="container-x">
          <div className="relative grid overflow-hidden rounded-[2rem] bg-forest text-white lg:grid-cols-2">
            <div className="relative min-h-72">
              <Image src="/images/concept/garden-pathway.webp" alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
              <span className="absolute left-4 top-4 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider">Concept rendering</span>
            </div>
            <div className="p-8 sm:p-12 lg:p-14">
              <Wallet className="h-9 w-9 text-sand" aria-hidden />
              <h2 className="mt-5 text-3xl font-extrabold sm:text-4xl">Your Dream Landscape. <span className="font-serif font-medium italic text-sand">Flexible Payment Options.</span></h2>
              <p className="mt-4 text-white/70">Ask about available financing options for qualifying landscape renovations, outdoor living, pavers, turf and more.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/finance/finance" className="btn btn-primary">Explore Financing Options</Link>
                <Link href="/estimate?financing=1" className="btn btn-ghost-light">Ask About Financing</Link>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/60">
                <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-sage-light" aria-hidden /> Licensed &amp; insured</li>
                <li className="flex items-center gap-2"><CalendarRange className="h-4 w-4 text-sage-light" aria-hidden /> Phased projects available</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <ExistingCustomers />

      {/* FAQ */}
      <section className="pb-24 sm:pb-32">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <SectionHeading eyebrow="FAQ" title="Questions, answered." serifWord="answered." />
            <Reveal delay={0.1}><Link href="/faq" className="btn btn-ghost-dark mt-8">All Questions <ArrowRight className="h-4 w-4" aria-hidden /></Link></Reveal>
          </div>
          <FAQ items={faqs.slice(0, 6)} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
