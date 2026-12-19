import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CalendarCheck, ClipboardList, FileText, Hammer, LogIn, MessageSquare, Receipt, CreditCard, CheckCircle2 } from "lucide-react";
import { site } from "@/lib/site";
import { Reveal, Counter } from "./motion";
import { SectionHeading } from "./ui";

export function ProcessSteps() {
  const steps = [
    { n: "01", icon: ClipboardList, t: "Request a Free Estimate", d: "Tell us about your property, ideas and project requirements." },
    { n: "02", icon: CalendarCheck, t: "On-Site Consultation", d: "Our team visits your property to discuss your vision, requirements and available options." },
    { n: "03", icon: FileText, t: "Design & Planning", d: "We develop a project plan based on your needs, preferences and budget." },
    { n: "04", icon: Hammer, t: "Professional Installation", d: "Our team brings your outdoor vision to life with quality workmanship and attention to detail." },
  ];
  return (
    <section className="relative overflow-hidden bg-forest py-24 text-ivory sm:py-32">
      <div className="topo-bg absolute inset-0 opacity-20" aria-hidden />
      <div className="container-x relative">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading dark eyebrow="How it works" title="From first call to final walkthrough." serifWord="final walkthrough" />
          <Reveal>
            <Link href="/estimate" className="btn btn-primary">Start Your Project <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </Reveal>
        </div>
        <ol className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1}>
              <li className="group relative h-full rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition hover:border-sand/50 hover:bg-white/[0.06]">
                <div className="flex items-center justify-between">
                  <span className="font-serif text-5xl italic text-sand/80">{s.n}</span>
                  <s.icon className="h-6 w-6 text-sage-light" aria-hidden />
                </div>
                <h3 className="mt-8 text-xl font-bold text-white">{s.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">{s.d}</p>
                {i < steps.length - 1 && <span className="absolute -right-3 top-1/2 hidden h-px w-6 bg-sand/40 lg:block" aria-hidden />}
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Stats() {
  const stats = [
    { to: 20, suffix: "+", label: "Years of landscaping experience" },
    { to: 14, suffix: "", label: "Specialized landscape services" },
    { to: 8, suffix: "", label: "Northern Nevada communities served" },
    { to: 5, suffix: ".0", label: "Star Google rating" },
  ];
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-forest/10 lg:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="bg-ivory p-7 sm:p-9">
          <dt className="sr-only">{s.label}</dt>
          <dd className="font-display text-5xl font-extrabold text-forest sm:text-6xl">
            <Counter to={s.to} />
            <span className="text-sand">{s.suffix}</span>
          </dd>
          <p className="mt-2 text-sm text-charcoal/65" aria-hidden>{s.label}</p>
        </div>
      ))}
    </dl>
  );
}

export function ExistingCustomers() {
  const items = [
    { icon: FileText, t: "View quotes" },
    { icon: CheckCircle2, t: "Approve estimates" },
    { icon: Receipt, t: "View invoices" },
    { icon: CreditCard, t: "Make payments" },
    { icon: MessageSquare, t: "Manage requests" },
    { icon: CalendarCheck, t: "Appointment info" },
  ];
  return (
    <section id="existing-customers" className="py-24">
      <div className="container-x">
        <div className="relative grid overflow-hidden rounded-[2rem] bg-ivory-2 lg:grid-cols-2">
          <div className="p-8 sm:p-12 lg:p-14">
            <p className="eyebrow text-sage">Existing customers</p>
            <h2 className="mt-4 text-3xl font-extrabold text-forest sm:text-4xl">Your account, one click away.</h2>
            <p className="mt-4 max-w-md text-charcoal/70">
              Sign in to the Apex Landscaping Client Hub — our secure customer portal powered by Jobber — to manage your service anytime.
            </p>
            <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {items.map((it) => (
                <li key={it.t} className="flex items-center gap-2 text-sm font-semibold text-forest">
                  <it.icon className="h-4 w-4 text-sage" aria-hidden /> {it.t}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={site.jobber.clientHub} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
                <LogIn className="h-4 w-4" aria-hidden /> Client Login
              </a>
              <a href={site.jobber.requestForm} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-dark">
                Submit a Service Request
              </a>
            </div>
            <p className="mt-4 text-xs text-charcoal/50">Opens the secure Jobber Client Hub in a new tab.</p>
          </div>
          <div className="relative min-h-72">
            <Image src="/images/projects/maintenance-trailer.webp" alt="Apex Landscaping maintenance trailer with commercial equipment" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function VideoReels() {
  const vids = [
    { src: "/videos/turf-install-drone.mp4", poster: "/images/projects/turf-install-drone.webp", t: "Artificial turf install — drone view", wide: true },
    { src: "/videos/flagstone-driveway.mp4", poster: "/images/projects/flagstone-driveway.webp", t: "Flagstone-style entry & boulders" },
    { src: "/videos/neighborhood-aerial.mp4", poster: "/images/projects/xeriscape-aerial.webp", t: "Hillside water-wise landscape" },
  ];
  return (
    <div className="grid gap-5 lg:grid-cols-[2fr_1fr_1fr]">
      {vids.map((v) => (
        <figure key={v.src} className={`relative overflow-hidden rounded-3xl bg-forest ${v.wide ? "aspect-video lg:aspect-auto" : "aspect-[9/16] max-h-[520px] sm:aspect-[3/4] lg:aspect-[9/16]"}`}>
          <video src={v.src} poster={v.poster} muted loop playsInline autoPlay preload="none" className="absolute inset-0 h-full w-full object-cover" aria-label={v.t} />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-4 text-sm font-semibold text-white">
            <span className="mb-1 block text-[10px] uppercase tracking-widest text-sand">Real Apex project</span>
            {v.t}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
