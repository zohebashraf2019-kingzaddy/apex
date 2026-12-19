import type { Metadata } from "next";
import { GoogleBadge, ReviewCard, ReviewCarousel, ReviewLinks } from "@/components/Reviews";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { reviews } from "@/data/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Customer Reviews",
  description: `Apex Landscaping LLC has a ${site.google.rating.toFixed(1)}-star Google rating. Read what Reno and Northern Nevada homeowners say about our work.`,
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  return (
    <>
      <PageHero eyebrow="Reviews" title="Trusted by Homeowners Across Northern Nevada" image="/images/projects/front-lawn-irrigation.webp" crumbs={[{ name: "Reviews", href: "/reviews" }]}>
        <GoogleBadge dark />
      </PageHero>
      <section className="py-20 sm:py-24">
        <div className="container-x grid items-start gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="Featured" title="In their words" />
            <p className="mt-5 text-charcoal/70">Every review shown here is from a real Apex Landscaping customer on Google. Where we haven&apos;t yet imported a review&apos;s full text, we show a short summary and link to the original.</p>
            <div className="mt-8"><ReviewLinks /></div>
          </div>
          <ReviewCarousel />
        </div>
      </section>
      <section className="bg-ivory-2 py-20">
        <div className="container-x">
          <SectionHeading eyebrow="All reviews" title="What customers are saying" />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {reviews.map((r) => <ReviewCard key={r.name} r={r} />)}
          </div>
        </div>
      </section>
      <CtaBand title="Become our next 5-star project." />
    </>
  );
}
