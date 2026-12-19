import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronRight, Phone, Star } from "lucide-react";
import { site } from "@/lib/site";
import { Reveal } from "./motion";

export function Stars({ n = 5, className = "h-4 w-4" }: { n?: number; className?: string }) {
  return (
    <span className="inline-flex gap-0.5 text-sand" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={className} fill={i < n ? "currentColor" : "none"} aria-hidden />
      ))}
    </span>
  );
}

export function ConceptTag({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/90 backdrop-blur ${className}`}
      title="Promotional concept rendering — not a completed Apex Landscaping project"
    >
      Concept rendering
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  dark = false,
  center = false,
  serifWord,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  dark?: boolean;
  center?: boolean;
  serifWord?: string;
}) {
  const parts = serifWord ? title.split(serifWord) : [title];
  return (
    <Reveal className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className={`eyebrow mb-4 flex items-center gap-3 ${center ? "justify-center" : ""} ${dark ? "text-sand" : "text-sage"}`}>
          <span className={`h-px w-8 ${dark ? "bg-sand" : "bg-sage"}`} />
          {eyebrow}
        </p>
      )}
      <h2 className={`text-3xl font-extrabold leading-[1.08] sm:text-4xl lg:text-5xl ${dark ? "text-ivory" : "text-forest"}`}>
        {serifWord ? (
          <>
            {parts[0]}
            <em className={`font-serif font-medium italic ${dark ? "text-sand" : "text-sage"}`}>{serifWord}</em>
            {parts[1]}
          </>
        ) : (
          title
        )}
      </h2>
      {text && <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-ivory/70" : "text-charcoal/70"}`}>{text}</p>}
    </Reveal>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; href: string }[] }) {
  const all = [{ name: "Home", href: "/" }, ...items];
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.href === "/" ? "" : it.href}`,
    })),
  };
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-white/70">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ol className="flex flex-wrap items-center gap-1.5">
        {all.map((it, i) => (
          <li key={it.href} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="h-3 w-3" aria-hidden />}
            {i < all.length - 1 ? (
              <Link href={it.href} className="hover:text-white">
                {it.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-white">
                {it.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
  image,
  crumbs,
  concept,
  children,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  image: string;
  crumbs: { name: string; href: string }[];
  concept?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <section className="grain relative isolate flex min-h-[62vh] items-end overflow-hidden bg-forest pb-16 pt-36 text-white sm:min-h-[68vh]">
      <Image src={image} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest via-forest/70 to-forest/30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest/80 to-transparent" />
      {concept && <ConceptTag className="absolute right-5 top-28" />}
      <div className="container-x">
        <Breadcrumbs items={crumbs} />
        {eyebrow && <p className="eyebrow mt-8 text-sand">{eyebrow}</p>}
        <h1 className="mt-4 max-w-4xl text-4xl font-extrabold leading-[1.04] sm:text-5xl lg:text-6xl">{title}</h1>
        {text && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">{text}</p>}
        {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}

export function CtaBand({
  title = "Ready to transform your outdoor space?",
  text = "Tell us about your property and ideas. We'll schedule a free on-site consultation.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-forest py-20 text-ivory">
      <div className="topo-bg absolute inset-0 opacity-25" aria-hidden />
      <div className="container-x relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <p className="eyebrow text-sand">Free estimates</p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">{title}</h2>
          <p className="mt-4 text-lg text-ivory/70">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/estimate" className="btn btn-primary">
            Get a Free Estimate <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <a href={site.phoneHref} className="btn btn-ghost-light">
            <Phone className="h-4 w-4" aria-hidden /> {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}

export function PendingNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-4 rounded-xl border border-dashed border-sand/70 bg-sand/10 px-4 py-3 text-sm text-charcoal/70">
      <strong className="text-forest">Pending confirmation:</strong> {children}
    </p>
  );
}
