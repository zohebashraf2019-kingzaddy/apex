import type { Metadata } from "next";
import { Clock, LogIn, Phone, ShieldCheck } from "lucide-react";
import EstimateForm from "@/components/EstimateForm";
import { PageHero } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request a Free Estimate",
  description: "Request a free landscaping estimate from Apex Landscaping LLC in Reno, NV. Share your project details and photos, and pick a consultation date.",
  alternates: { canonical: "/estimate" },
};

export default function EstimatePage() {
  return (
    <>
      <PageHero eyebrow="Free estimate" title="Let's talk about your outdoor space." text="A few details now help our team prepare before arrival. It takes about 3 minutes." image="/images/projects/curved-paver-walkway.webp" crumbs={[{ name: "Get an Estimate", href: "/estimate" }]} />
      <section className="py-16 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_320px]">
          <EstimateForm />
          <aside className="h-fit space-y-4 lg:sticky lg:top-28">
            <div className="rounded-3xl bg-forest p-7 text-white">
              <p className="eyebrow text-sand">Prefer to call?</p>
              <a href={site.phoneHref} className="mt-3 flex items-center gap-2 font-display text-2xl font-extrabold hover:text-sand"><Phone className="h-5 w-5" aria-hidden /> {site.phone}</a>
              <p className="mt-2 text-sm text-white/65">Call or text. {site.hours[0].days}, {site.hours[0].time}.</p>
            </div>
            <ul className="card space-y-4 p-7 text-sm text-charcoal/75">
              <li className="flex gap-3"><ShieldCheck className="h-5 w-5 shrink-0 text-sage" aria-hidden /> Licensed, insured and family-owned</li>
              <li className="flex gap-3"><Clock className="h-5 w-5 shrink-0 text-sage" aria-hidden /> Requested dates are confirmed by our team</li>
              <li className="flex gap-3"><LogIn className="h-5 w-5 shrink-0 text-sage" aria-hidden /> <span>Existing customer? <a href={site.jobber.clientHub} target="_blank" rel="noopener noreferrer" className="font-semibold text-forest underline">Use the Client Hub</a></span></li>
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
