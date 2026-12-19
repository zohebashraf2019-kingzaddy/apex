import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import ProjectGallery from "@/components/ProjectGallery";
import { FAQ } from "@/components/sections";
import { ConceptTag, CtaBand, PageHero, PendingNote, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { getService, services } from "@/data/services";
import { projects } from "@/data/content";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: `${s.name} in Reno, NV`,
    description: `${s.short} Apex Landscaping serves Reno, Sparks, Spanish Springs, Carson City and Northern Nevada. Free estimates: ${site.phone}.`,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: `${s.name} | Apex Landscaping LLC`, description: s.short, images: [{ url: s.image }] },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const related = projects.filter((p) => p.services.includes(s.slug));
  const ld = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.name,
    description: s.short,
    provider: { "@id": `${site.url}/#business` },
    areaServed: "Reno, Sparks and Northern Nevada",
    url: `${site.url}/services/${s.slug}`,
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([ld, faqLd]) }} />
      <PageHero eyebrow={s.name} title={s.heroTitle} text={s.heroText} image={s.image} concept={s.concept} crumbs={[{ name: "Services", href: "/services" }, { name: s.name, href: `/services/${s.slug}` }]}>
        <Link href={`/estimate`} className="btn btn-primary">Request an Estimate <ArrowRight className="h-4 w-4" aria-hidden /></Link>
        <a href={site.phoneHref} className="btn btn-ghost-light"><Phone className="h-4 w-4" aria-hidden /> {site.phone}</a>
      </PageHero>

      <section className="py-20 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <SectionHeading eyebrow="Service overview" title={s.name} />
            <Reveal delay={0.1} className="prose-apex mt-6 text-lg">
              {s.overview.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </Reveal>
            {s.pending && <PendingNote>{s.pending}</PendingNote>}
          </div>
          <Reveal delay={0.15}>
            <div className="rounded-3xl bg-forest p-8 text-white">
              <p className="eyebrow text-sand">What&apos;s included</p>
              <ul className="mt-6 space-y-3">
                {s.includes.map((i) => (
                  <li key={i} className="flex items-start gap-3 text-[15px]"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-lime" aria-hidden /> {i}</li>
                ))}
              </ul>
              <Link href="/estimate" className="btn btn-primary mt-8 w-full">Get a Free Estimate</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory-2 py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Why it matters" title="The Apex difference" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {s.benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.08}>
                <div className="card h-full p-8">
                  <span className="font-serif text-4xl italic text-sand">0{i + 1}</span>
                  <h3 className="mt-4 text-xl font-bold text-forest">{b.title}</h3>
                  <p className="mt-2 leading-relaxed text-charcoal/70">{b.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Project images" title={related.length ? "Recent work" : "Inspiration"} />
          {related.length ? (
            <div className="mt-10"><ProjectGallery items={related} filters={false} limit={6} /></div>
          ) : (
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {s.gallery.map((g) => (
                <figure key={g.src} className="relative aspect-[4/3] overflow-hidden rounded-3xl">
                  <Image src={g.src} alt={g.alt} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover" />
                  {g.concept && <ConceptTag className="absolute left-4 top-4" />}
                </figure>
              ))}
            </div>
          )}
          {s.concept && <p className="mt-4 text-sm text-charcoal/55">Images marked “Concept rendering” are promotional concepts, not completed Apex projects. Ask us for examples of our {s.name.toLowerCase()} work.</p>}
        </div>
      </section>

      <section className="bg-ivory-2 py-20 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <SectionHeading eyebrow="FAQ" title={`${s.name} questions`} />
          <FAQ items={s.faqs} />
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Related services" title="Often paired with" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {s.related.map((r) => getService(r)).filter(Boolean).map((r) => <ServiceCard key={r!.slug} service={r!} />)}
          </div>
        </div>
      </section>
      <CtaBand title={`Ready to talk about ${s.name.toLowerCase()}?`} />
    </>
  );
}
