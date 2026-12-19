import type { Metadata } from "next";
import Estimator from "@/components/Estimator";
import Visualizer from "@/components/Visualizer";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Project Estimator & Outdoor Space Visualizer",
  description: "Plan your Reno landscaping project online: choose services, size, style, budget and timeline, preview a conceptual backyard layout, and send it to Apex Landscaping.",
  alternates: { canonical: "/estimator" },
};

export default function EstimatorPage() {
  return (
    <>
      <PageHero eyebrow="Project estimator" title="Design Your Dream Outdoor Space" text="Explore project options, organize your ideas and prepare an inquiry for our team — it takes about two minutes." image="/images/concept/garden-pathway.webp" concept crumbs={[{ name: "Project Estimator", href: "/estimator" }]} />
      <section className="py-16 sm:py-24">
        <div className="container-x"><Estimator /></div>
      </section>
      <section id="visualizer" className="scroll-mt-24 bg-ivory-2 py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Outdoor space visualizer" title="Picture the possibilities." serifWord="possibilities." text="Toggle surfaces and features to sketch a conceptual backyard plan, then attach it to your estimate request." />
          <div className="mt-12"><Visualizer /></div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
