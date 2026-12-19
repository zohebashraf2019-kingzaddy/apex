import type { Metadata } from "next";
import Landing from "@/components/Landing";
import { projects } from "@/data/content";

export const metadata: Metadata = {
  title: "Commercial Landscaping in Northern Nevada",
  description: "Commercial landscape maintenance, irrigation, turf, hardscape improvements and snow & ice services for businesses and HOAs in Reno and Northern Nevada.",
  alternates: { canonical: "/commercial-landscaping" },
};

export default function Page() {
  return (
    <Landing
      kind="commercial"
      title="Dependable care for professional properties."
      text="Commercial maintenance, irrigation and landscape improvements for businesses, HOAs and property managers across Northern Nevada."
      image="/images/projects/front-lawn-irrigation.webp"
      sideImage="/images/projects/maintenance-trailer.webp"
      intro="Your landscape is the first thing customers, tenants and residents see. We keep commercial properties clean, green and safe with recurring maintenance, efficient irrigation, upgrades and winter snow and ice services — with straightforward communication and billing through our client portal."
      points={["Professional property appearance", "Recurring commercial maintenance", "Irrigation management", "Landscape improvements", "Snow & ice removal", "Online invoices & payments"]}
      services={["maintenance", "irrigation-systems", "artificial-turf", "decorative-rock", "landscape-construction-design", "lawn-care"]}
      projects={projects.filter((p) => p.categories.includes("Commercial Landscaping"))}
    />
  );
}
