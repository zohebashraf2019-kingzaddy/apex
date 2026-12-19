import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/data/services";
import { areas, projects } from "@/data/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPaths = ["", "/about", "/services", "/projects", "/estimator", "/estimate", "/service-areas", "/finance/finance", "/reviews", "/contact", "/faq", "/residential-landscaping", "/commercial-landscaping", "/join-our-team", "/existing-customers", "/privacy-policy", "/terms-of-service", "/sms-terms", "/accessibility"];
  return [
    ...staticPaths.map((p) => ({ url: `${site.url}${p}`, lastModified: now, priority: p === "" ? 1 : 0.7 })),
    ...services.map((s) => ({ url: `${site.url}/services/${s.slug}`, lastModified: now, priority: 0.9 })),
    ...areas.map((a) => ({ url: `${site.url}/service-areas/${a.slug}`, lastModified: now, priority: 0.8 })),
    ...projects.map((p) => ({ url: `${site.url}/projects/${p.slug}`, lastModified: now, priority: 0.6 })),
  ];
}
