import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/inter";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ConsentAnalytics from "@/components/ConsentAnalytics";
import { site } from "@/lib/site";
import { areas } from "@/data/content";
import { services } from "@/data/services";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Apex Landscaping LLC | Landscaping & Hardscaping in Reno, NV",
    template: "%s | Apex Landscaping LLC",
  },
  description:
    "Family-owned landscaping company in Reno, NV with 20+ years of experience. Landscape design, pavers & hardscaping, artificial turf, xeriscaping, irrigation and lawn care across Northern Nevada.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    url: site.url,
    title: "Apex Landscaping LLC | Exceptional Landscapes. Built to Last.",
    description: site.supporting,
    images: [{ url: "/images/projects/curved-paver-walkway.webp", width: 1350, height: 1800, alt: "Curved paver walkway by Apex Landscaping" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#172C22", width: "device-width", initialScale: 1 };

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LandscapingBusiness",
  "@id": `${site.url}/#business`,
  name: site.name,
  url: site.url,
  telephone: "+1-775-815-7135",
  email: site.email,
  image: `${site.url}/images/projects/curved-paver-walkway.webp`,
  logo: `${site.url}/images/brand/apex-logo.png`,
  slogan: site.tagline,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.zip,
    addressCountry: "US",
  },
  geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
  openingHours: site.hoursSchema,
  areaServed: areas.map((a) => ({ "@type": "City", name: `${a.name}, NV` })),
  sameAs: [site.social.facebook, site.social.instagram, site.social.yelp],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Landscaping services",
    itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, url: `${site.url}/services/${s.slug}` } })),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ConsentAnalytics />
      </body>
    </html>
  );
}
