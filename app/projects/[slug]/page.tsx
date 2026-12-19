import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, MapPin, Wrench } from "lucide-react";
import BeforeAfter from "@/components/BeforeAfter";
import ProjectGallery from "@/components/ProjectGallery";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { projects } from "@/data/content";
import { getService } from "@/data/services";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.title, description: p.overview, alternates: { canonical: `/projects/${p.slug}` }, openGraph: { images: [{ url: p.cover }] } };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const others = projects.filter((x) => x.slug !== p.slug && x.categories.some((c) => p.categories.includes(c))).slice(0, 3);

  return (
    <>
      <PageHero eyebrow={p.categories.join(" · ")} title={p.title} image={p.cover} crumbs={[{ name: "Our Projects", href: "/projects" }, { name: p.title, href: `/projects/${p.slug}` }]} />
      <section className="py-20 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <SectionHeading eyebrow="Project overview" title="About this project" />
            <p className="mt-6 text-lg leading-relaxed text-charcoal/75">{p.overview}</p>
            {p.before && p.after && (
              <div className="mt-12">
                <h2 className="mb-5 font-display text-2xl font-bold text-forest">Before &amp; after</h2>
                <BeforeAfter before={p.before} after={p.after} alt={p.title} />
              </div>
            )}
            {p.video && (
              <div className="mt-12">
                <h2 className="mb-5 font-display text-2xl font-bold text-forest">Project video</h2>
                <video src={p.video} poster={p.cover} controls muted playsInline preload="metadata" className="max-h-[640px] w-full rounded-3xl bg-black object-contain" />
              </div>
            )}
          </div>
          <aside className="h-fit space-y-5 lg:sticky lg:top-28">
            <div className="rounded-3xl bg-forest p-7 text-white">
              <p className="flex items-center gap-2 text-sm text-white/70"><MapPin className="h-4 w-4 text-sand" aria-hidden /> {p.location}</p>
              <p className="eyebrow mt-6 text-sand">Services performed</p>
              <ul className="mt-3 space-y-2">
                {p.services.map((s) => {
                  const svc = getService(s);
                  return svc ? (
                    <li key={s}><Link href={`/services/${s}`} className="flex items-center gap-2 hover:text-sand"><Wrench className="h-4 w-4 text-sage-light" aria-hidden /> {svc.name}</Link></li>
                  ) : null;
                })}
              </ul>
              <Link href={`/estimate?service=${encodeURIComponent("Complete landscape transformation")}`} className="btn btn-primary mt-8 w-full">Request a Similar Project <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            </div>
          </aside>
        </div>
      </section>
      <section className="bg-ivory-2 py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Gallery" title="Completed project photos" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {p.gallery.map((g) => (
              <figure key={g.src} className="relative aspect-[4/5] overflow-hidden rounded-3xl">
                <Image src={g.src} alt={g.alt} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-sm text-white">{g.alt}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      {others.length > 0 && (
        <section className="py-20">
          <div className="container-x">
            <SectionHeading eyebrow="More work" title="Related projects" />
            <div className="mt-10"><ProjectGallery items={others} filters={false} /></div>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
