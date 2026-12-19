import type { Metadata } from "next";
import Link from "next/link";
import ProjectGallery from "@/components/ProjectGallery";
import { VideoReels } from "@/components/blocks";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Landscaping Projects & Portfolio",
  description: "Real Apex Landscaping projects across Reno and Northern Nevada: paver walkways and patios, artificial turf, xeriscaping, hardscaping and lawn care.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero eyebrow="Our projects" title="Real Projects. Remarkable Transformations." text="Authentic Apex Landscaping work from across Northern Nevada. Filter by category, open any photo, or view project details." image="/images/projects/artificial-turf-paver-border.webp" crumbs={[{ name: "Our Projects", href: "/projects" }]}>
        <Link href="/estimate" className="btn btn-primary">Start Your Project</Link>
      </PageHero>
      <section className="py-20 sm:py-24">
        <div className="container-x"><ProjectGallery /></div>
      </section>
      <section className="bg-ivory-2 py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="On the job" title="See our crews at work" />
          <div className="mt-10"><VideoReels /></div>
        </div>
      </section>
      <CtaBand title="Like what you see? Let's plan yours." />
    </>
  );
}
