import type { Metadata } from "next";
import { FAQ } from "@/components/sections";
import { CtaBand, PageHero } from "@/components/ui";
import { faqs } from "@/data/content";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers about Apex Landscaping services, service areas, HOAs, estimates, invoices, financing and lawn care sign-up.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero eyebrow="FAQ" title="Frequently asked questions" image="/images/projects/side-yard-paver-path.webp" crumbs={[{ name: "FAQ", href: "/faq" }]} />
      <section className="py-20"><div className="container-x max-w-4xl"><FAQ items={faqs} /></div></section>
      <CtaBand />
    </>
  );
}
