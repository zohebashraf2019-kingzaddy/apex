import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import ServiceCard from "./ServiceCard";
import ProjectGallery from "./ProjectGallery";
import { CtaBand, PageHero, SectionHeading } from "./ui";
import { getService } from "@/data/services";
import type { Project } from "@/data/content";

export default function Landing(props: {
  kind: "residential" | "commercial";
  title: string;
  text: string;
  image: string;
  intro: string;
  points: string[];
  services: string[];
  projects: Project[];
  sideImage: string;
}) {
  const label = props.kind === "residential" ? "Residential Landscaping" : "Commercial Landscaping";
  const href = `/${props.kind}-landscaping`;
  return (
    <>
      <PageHero eyebrow={label} title={props.title} text={props.text} image={props.image} crumbs={[{ name: label, href }]}>
        <Link href={`/estimate${props.kind === "commercial" ? "?type=commercial" : ""}`} className="btn btn-primary">
          {props.kind === "residential" ? "Request a Home Estimate" : "Request a Commercial Proposal"} <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </PageHero>
      <section className="py-20 sm:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="What we focus on" title={props.kind === "residential" ? "Outdoor spaces made for living." : "Properties that make the right impression."} />
            <p className="mt-6 text-lg leading-relaxed text-charcoal/75">{props.intro}</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {props.points.map((p) => <li key={p} className="flex gap-2.5 font-semibold text-forest"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sage" aria-hidden /> {p}</li>)}
            </ul>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]"><Image src={props.sideImage} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" /></div>
        </div>
      </section>
      <section className="bg-ivory-2 py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Services" title={`${label} services`} />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {props.services.map((s) => <ServiceCard key={s} service={getService(s)!} />)}
          </div>
        </div>
      </section>
      {props.projects.length > 0 && (
        <section className="py-20">
          <div className="container-x">
            <SectionHeading eyebrow="Projects" title="Recent work" />
            <div className="mt-10"><ProjectGallery items={props.projects} filters={false} limit={3} /></div>
          </div>
        </section>
      )}
      <CtaBand title={props.kind === "residential" ? "Let's design your backyard." : "Let's talk about your property."} />
    </>
  );
}
