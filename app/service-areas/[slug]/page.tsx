import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, MapPin } from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import { ZipChecker } from "@/components/ServiceAreaMap";
import ProjectGallery from "@/components/ProjectGallery";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { areas } from "@/data/content";
import { getService } from "@/data/services";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return areas.map((a) => ({ slug: a.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = areas.find((x) => x.slug === slug);
  if (!a) return {};
  return {
    title: `Landscaping in ${a.name}, NV`,
    description: `Landscaping, hardscaping, artificial turf and lawn care in ${a.name}, Nevada from Apex Landscaping LLC. Free estimates — ${site.phone}.`,
    alternates: { canonical: `/service-areas/${a.slug}` },
  };
}

export default async function AreaPage({ params }: Props) {
  const { slug } = await params;
  const a = areas.find((x) => x.slug === slug);
  if (!a) notFound();
  return (
    <>
      <PageHero eyebrow={`${a.name}, Nevada`} title={`Landscaping in ${a.name}`} text={a.intro} image={a.slug === "north-valleys" ? "/images/projects/curved-paver-walkway.webp" : "/images/projects/xeriscape-aerial.webp"} crumbs={[{ name: "Service Areas", href: "/service-areas" }, { name: a.name, href: `/service-areas/${a.slug}` }]}>
        <Link href={`/estimate?zip=${a.zips[0]}`} className="btn btn-primary">Get a Free Estimate in {a.name}</Link>
      </PageHero>
      <section className="py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <SectionHeading eyebrow="Local know-how" title={`What to know about ${a.name} landscapes`} />
            <ul className="mt-8 space-y-4">
              {a.notes.map((n) => <li key={n} className="flex gap-3 text-lg text-charcoal/75"><CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-sage" aria-hidden /> {n}</li>)}
            </ul>
            <p className="mt-8 flex items-center gap-2 text-sm text-charcoal/55"><MapPin className="h-4 w-4" aria-hidden /> ZIP codes served include {a.zips.join(", ")}.</p>
          </div>
          <ZipChecker />
        </div>
      </section>
      <section className="bg-ivory-2 py-20">
        <div className="container-x">
          <SectionHeading eyebrow={`Popular in ${a.name}`} title="Services our neighbors request most" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {a.popular.map((s) => <ServiceCard key={s} service={getService(s)!} />)}
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Our work" title="Recent Northern Nevada projects" />
          <div className="mt-10"><ProjectGallery limit={3} filters={false} /></div>
        </div>
      </section>
      <CtaBand title={`Serving ${a.name} homeowners & businesses.`} />
    </>
  );
}
