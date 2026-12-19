import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/data/services";
import { ConceptTag } from "./ui";

export default function ServiceCard({ service, size = "md" }: { service: Service; size?: "md" | "lg" }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className={`group relative isolate flex flex-col justify-end overflow-hidden rounded-3xl bg-forest p-6 text-white ${size === "lg" ? "min-h-[440px]" : "min-h-[340px]"}`}
    >
      <Image
        src={service.image}
        alt=""
        fill
        sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
        className="-z-20 object-cover transition-transform duration-[1200ms] ease-[var(--ease-soft)] group-hover:scale-110"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest via-forest/45 to-transparent transition-opacity duration-500 group-hover:opacity-95" />
      {service.concept && <ConceptTag className="absolute left-5 top-5" />}
      <span className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-white/10 backdrop-blur transition duration-500 group-hover:rotate-45 group-hover:border-sand group-hover:bg-sand group-hover:text-forest">
        <ArrowUpRight className="h-5 w-5" aria-hidden />
      </span>
      <p className="eyebrow text-sand/90">{service.group}</p>
      <h3 className="mt-2 text-2xl font-extrabold leading-tight">{service.name}</h3>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/75">{service.short}</p>
    </Link>
  );
}
