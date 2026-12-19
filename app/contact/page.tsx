import type { Metadata } from "next";
import { Clock, LogIn, Mail, MapPin, Phone } from "lucide-react";
import EstimateForm from "@/components/EstimateForm";
import { RegionMap } from "@/components/ServiceAreaMap";
import { FacebookIcon, InstagramIcon, YelpIcon } from "@/components/icons";
import { PageHero, PendingNote } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Apex Landscaping — Reno, NV",
  description: `Contact Apex Landscaping LLC in Reno, NV. Call or text ${site.phone}, email ${site.email}, or request a free estimate online.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Let's Bring Your Outdoor Vision to Life." text="Call, text, email or send a request below. We'll get back to you to discuss your project." image="/images/projects/side-yard-paver-path.webp" crumbs={[{ name: "Contact", href: "/contact" }]} />
      <section className="py-16 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[380px_1fr]">
          <aside className="space-y-5">
            <div className="rounded-3xl bg-forest p-8 text-white">
              <p className="font-display text-xl font-extrabold">{site.name}</p>
              <ul className="mt-6 space-y-5 text-[15px]">
                <li><a href={site.phoneHref} className="flex items-center gap-3 hover:text-sand"><Phone className="h-5 w-5 text-sand" aria-hidden /> {site.phone}</a></li>
                <li><a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-sand"><Mail className="h-5 w-5 text-sand" aria-hidden /> {site.email}</a></li>
                <li className="flex gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sand" aria-hidden /><span>{site.address.street}<br />{site.address.city}, {site.address.stateLong} {site.address.zip}</span></li>
                <li className="flex gap-3"><Clock className="mt-0.5 h-5 w-5 shrink-0 text-sand" aria-hidden /><span>{site.hours.map((h) => <span key={h.days} className="block">{h.days}: {h.time}</span>)}</span></li>
              </ul>
              <div className="mt-7 flex gap-2">
                <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-full border border-white/20 hover:border-sand hover:text-sand"><FacebookIcon className="h-4 w-4" /></a>
                <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full border border-white/20 hover:border-sand hover:text-sand"><InstagramIcon className="h-4 w-4" /></a>
                <a href={site.social.yelp} target="_blank" rel="noopener noreferrer" aria-label="Yelp" className="grid h-10 w-10 place-items-center rounded-full border border-white/20 hover:border-sand hover:text-sand"><YelpIcon className="h-4 w-4" /></a>
              </div>
              <a href={site.jobber.clientHub} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-7 w-full"><LogIn className="h-4 w-4" aria-hidden /> Client Login</a>
            </div>
            <PendingNote>Business hours are from the Google listing, and our office is not set up for walk-ins — please call ahead. Hours and visit policy to be confirmed by the owner.</PendingNote>
            <div className="overflow-hidden rounded-3xl"><RegionMap /></div>
          </aside>
          <EstimateForm />
        </div>
      </section>
    </>
  );
}
