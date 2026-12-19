/**
 * Central business information. Anything marked `verified: false` or `null`
 * is pending owner confirmation and is either hidden or labeled on the site.
 */
export const site = {
  name: "Apex Landscaping LLC",
  shortName: "Apex Landscaping",
  tagline: "Design. Build. Maintain.",
  headline: "Exceptional Landscapes. Built to Last.",
  supporting:
    "Transforming Northern Nevada's outdoor spaces with expert craftsmanship, innovative design and dependable maintenance.",
  owner: "Roy",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.apexlandscapingnv.com",
  phone: "(775) 815-7135",
  phoneHref: "tel:+17758157135",
  smsHref: "sms:+17758157135",
  email: "roy@apexscapes.com",
  address: {
    street: "10003 Rapid Creek Court",
    city: "Reno",
    state: "NV",
    stateLong: "Nevada",
    zip: "89506",
    // Pending: confirm whether the address is open to customer visits.
    openToVisits: false,
  },
  geo: { lat: 39.6476, lng: -119.8743 },
  // From the Google Business listing. Confirm with owner before launch.
  hours: [
    { days: "Monday – Saturday", time: "7:00 AM – 5:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
  hoursSchema: "Mo-Sa 07:00-17:00",
  experience: "20+",
  credentials: "Licensed & Insured",
  google: {
    rating: 5.0,
    count: 7,
    // Retrieve & verify the exact Google Business review URLs before launch.
    reviewsUrl: "https://www.google.com/search?q=Apex+Landscaping+LLC+Reno+NV+reviews",
    writeReviewUrl: null as string | null,
  },
  social: {
    facebook: "https://www.facebook.com/p/Apex-Landscaping-LLC-61556691818965/",
    instagram: "https://www.instagram.com/apexlandscapingnv/",
    yelp: "https://www.yelp.com/biz/apex-landscaping-reno-2",
    linktree: "https://linktr.ee/apexlandscaping",
  },
  jobber: {
    clientHub:
      "https://clienthub.getjobber.com/client_hubs/3892340b-f024-478f-af86-01e284a3ac9c/login/new?source=share_login",
    requestForm:
      "https://clienthub.getjobber.com/hubs/3892340b-f024-478f-af86-01e284a3ac9c/public/requests/1612182/new",
  },
  financing: {
    legacyPage: "/finance/finance",
    // Pending: the verified lender application link from the owner.
    applicationUrl: null as string | null,
  },
  careers: {
    applicationUrl: "https://tr.ee/QglWSz47M0",
  },
  developer: { name: "Nexora Digital LLC", url: "https://www.nexoradigital.live" },
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services", mega: true },
  { label: "Our Projects", href: "/projects" },
  { label: "Project Estimator", href: "/estimator" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "Financing", href: "/finance/finance" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
] as const;
