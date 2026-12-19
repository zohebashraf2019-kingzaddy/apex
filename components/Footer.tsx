import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, LogIn } from "lucide-react";
import { site } from "@/lib/site";
import { services } from "@/data/services";
import { areas } from "@/data/content";
import { FacebookIcon, InstagramIcon, YelpIcon } from "./icons";
import FooterYear from "./FooterYear";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest pb-24 pt-20 text-ivory/75 md:pb-10">
      <div className="topo-bg absolute inset-0 opacity-15" aria-hidden />
      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Image src="/images/brand/apex-logo-sm.png" alt="Apex Landscaping LLC" width={150} height={97} className="h-20 w-auto" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed">
              Apex Landscaping LLC is a family-owned landscaping and outdoor construction company serving Reno and Northern Nevada. Design. Build. Maintain.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { href: site.social.facebook, label: "Facebook", Icon: FacebookIcon },
                { href: site.social.instagram, label: "Instagram", Icon: InstagramIcon },
                { href: site.social.yelp, label: "Yelp", Icon: YelpIcon },
              ].map(({ href, label, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Apex Landscaping on ${label}`} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition hover:border-sand hover:text-sand">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <div className="mt-8 grid gap-2 text-sm">
              <Link href="/estimate" className="btn btn-primary w-fit !py-2.5">Request an Estimate</Link>
              <a href={site.jobber.clientHub} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 font-semibold text-sand hover:text-white">
                <LogIn className="h-4 w-4" aria-hidden /> Client Login
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="eyebrow text-sand">Services</p>
            <ul className="mt-5 grid gap-x-6 gap-y-2.5 text-sm sm:grid-cols-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="hover:text-white">{s.name}</Link>
                </li>
              ))}
              <li><Link href="/residential-landscaping" className="hover:text-white">Residential Landscaping</Link></li>
              <li><Link href="/commercial-landscaping" className="hover:text-white">Commercial Landscaping</Link></li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-sand">Contact</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li><a href={site.phoneHref} className="flex items-center gap-2.5 hover:text-white"><Phone className="h-4 w-4 text-sand" aria-hidden />{site.phone}</a></li>
              <li><a href={`mailto:${site.email}`} className="flex items-center gap-2.5 hover:text-white"><Mail className="h-4 w-4 text-sand" aria-hidden />{site.email}</a></li>
              <li className="flex gap-2.5"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sand" aria-hidden /><span>{site.address.street}<br />{site.address.city}, {site.address.stateLong} {site.address.zip}</span></li>
            </ul>
            <p className="eyebrow mt-8 text-sand">Service Areas</p>
            <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5 text-sm">
              {areas.map((a) => (
                <li key={a.slug}><Link href={`/service-areas/${a.slug}`} className="hover:text-white">{a.name}</Link></li>
              ))}
            </ul>
            <p className="eyebrow mt-8 text-sand">Company</p>
            <ul className="mt-4 grid grid-cols-2 gap-1.5 text-sm">
              <li><Link href="/about" className="hover:text-white">About</Link></li>
              <li><Link href="/projects" className="hover:text-white">Projects</Link></li>
              <li><Link href="/finance/finance" className="hover:text-white">Financing</Link></li>
              <li><Link href="/reviews" className="hover:text-white">Reviews</Link></li>
              <li><Link href="/join-our-team" className="hover:text-white">Careers</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-ivory/55 lg:flex-row lg:items-center lg:justify-between">
          <p>© <FooterYear /> Apex Landscaping LLC. All rights reserved. Licensed &amp; insured.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li><Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/terms-of-service" className="hover:text-white">Terms of Service</Link></li>
            <li><Link href="/sms-terms" className="hover:text-white">SMS Privacy &amp; Terms</Link></li>
            <li><Link href="/accessibility" className="hover:text-white">Accessibility</Link></li>
          </ul>
          <p>
            Designed &amp; Maintained by{" "}
            <a href={site.developer.url} target="_blank" rel="noopener" className="font-semibold text-ivory/80 hover:text-sand">
              {site.developer.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
