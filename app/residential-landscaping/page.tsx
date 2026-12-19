import type { Metadata } from "next";
import Landing from "@/components/Landing";
import { projects } from "@/data/content";

export const metadata: Metadata = {
  title: "Residential Landscaping in Reno, NV",
  description: "Backyard transformations, curb appeal, artificial turf, pavers and low-maintenance landscaping for Reno and Northern Nevada homeowners.",
  alternates: { canonical: "/residential-landscaping" },
};

export default function Page() {
  return (
    <Landing
      kind="residential"
      title="Backyards you'll actually use. Curb appeal you'll love."
      text="From front yard refreshes to complete backyard builds, we create family-friendly, low-maintenance outdoor spaces made for the way you live."
      image="/images/projects/curved-paver-walkway.webp"
      sideImage="/images/projects/artificial-turf-paver-border.webp"
      intro="Your yard should work for you — a place for kids and pets, a patio for dinners outside, and a front yard that looks great without eating up your weekends. We design and build residential landscapes around your lifestyle, budget and HOA requirements."
      points={["Beautiful backyards", "Improved curb appeal", "Family-friendly spaces", "Low-maintenance landscaping", "Custom outdoor living", "HOA documentation help"]}
      services={["landscape-construction-design", "pavers-and-hardscaping-services", "artificial-turf", "decorative-rock", "lawn-care", "pergola"]}
      projects={projects.filter((p) => !p.categories.includes("Commercial Landscaping"))}
    />
  );
}
