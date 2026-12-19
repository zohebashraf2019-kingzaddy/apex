import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Phone } from "lucide-react";
import { FAQ } from "@/components/sections";
import { CtaBand, PageHero, PendingNote, SectionHeading } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Landscape Financing Options",
  description: "Ask Apex Landscaping about available financing options for landscape renovations, outdoor living, pavers, artificial turf and other qualifying projects in Reno, NV.",
  alternates: { canonical: "/finance/finance" },
};

export default function FinancePage() {
  const apply = site.financing.applicationUrl;
  return (
    <>
      <PageHero eyebrow="Financing" title="Your Dream Landscape. Flexible Payment Options." text="Quality landscaping is an investment. Ask us about available financing options through our lending partners so you can move forward without compromising on quality." image="/images/concept/pergola-fire-kitchen.webp" concept crumbs={[{ name: "Financing", href: "/finance/finance" }]}>
        {apply ? (
          <a href={apply} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Explore Financing Options</a>
        ) : (
          <Link href="/estimate?financing=1" className="btn btn-primary">Explore Financing Options</Link>
        )}
        <a href={site.phoneHref} className="btn btn-ghost-light"><Phone className="h-4 w-4" aria-hidden /> Ask Our Team</a>
      </PageHero>
      <section className="py-20 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Affordable solutions" title="Make your outdoor vision a reality." />
            <p className="mt-6 text-lg leading-relaxed text-charcoal/75">Whether you&apos;re planning a full-scale landscape construction project or seasonal enhancements, customers can inquire about available financing options to help manage project costs.</p>
            <p className="mt-4 leading-relaxed text-charcoal/70">Financing availability, terms and approval are determined by the lender. Our team will walk you through current options during your consultation.</p>
            {!apply && <PendingNote>The verified lender application link will be added here once provided by Apex Landscaping.</PendingNote>}
          </div>
          <div className="rounded-3xl bg-forest p-8 text-white sm:p-10">
            <p className="eyebrow text-sand">Projects that may qualify</p>
            <ul className="mt-6 space-y-4">
              {["Complete landscape renovations", "Outdoor living projects", "Pavers and hardscaping", "Artificial turf", "Other qualifying improvements"].map((x) => (
                <li key={x} className="flex items-center gap-3 text-lg"><CheckCircle2 className="h-5 w-5 text-lime" aria-hidden /> {x}</li>
              ))}
            </ul>
            <Link href="/estimate?financing=1" className="btn btn-primary mt-9 w-full">Request an Estimate &amp; Ask About Financing</Link>
          </div>
        </div>
      </section>
      <section className="bg-ivory-2 py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <SectionHeading eyebrow="FAQ" title="Financing questions" />
          <FAQ items={[
            { q: "How do I apply for financing?", a: "Ask our team during your estimate or consultation. We'll share the current application process with you." },
            { q: "What are the rates and terms?", a: "Rates, terms and approval are set by the lender and depend on your application. We don't publish rates on this site." },
            { q: "Can I phase my project instead?", a: "Yes. Many customers build in stages to fit their budget — ask us about a phased plan." },
          ]} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
