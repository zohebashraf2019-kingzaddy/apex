const P = "/images/projects/";

/* ------------------------------- Projects ------------------------------- */
export type ProjectCategory =
  | "Backyard Transformations"
  | "Pavers & Hardscaping"
  | "Artificial Turf"
  | "Xeriscaping"
  | "Retaining Walls"
  | "Outdoor Living"
  | "Lawn Care"
  | "Commercial Landscaping";

export type Project = {
  slug: string;
  title: string;
  location: string;
  categories: ProjectCategory[];
  services: string[];
  cover: string;
  overview: string;
  before?: string;
  after?: string;
  gallery: { src: string; alt: string }[];
  video?: string;
  tall?: boolean;
};

/** All projects below use authentic Apex Landscaping photos/videos supplied by the business. */
export const projects: Project[] = [
  {
    slug: "side-yard-paver-walkway-transformation",
    title: "Side Yard Paver Walkway Transformation",
    location: "Northern Nevada",
    categories: ["Pavers & Hardscaping", "Backyard Transformations"],
    services: ["pavers-and-hardscaping-services", "decorative-rock", "dirt-work"],
    cover: P + "paver-walkway-after.webp",
    before: P + "paver-walkway-before.webp",
    after: P + "paver-walkway-after.webp",
    overview:
      "A muddy, uneven side yard became a clean, curved paver walkway framed with fresh rock — giving the homeowners a dry, attractive path from the driveway to the carport.",
    gallery: [
      { src: P + "paver-walkway-before.webp", alt: "Before: dirt and loose gravel along the side of the home" },
      { src: P + "paver-walkway-after.webp", alt: "After: curved paver walkway with rock border" },
    ],
    tall: true,
  },
  {
    slug: "curved-paver-walkway-and-patio",
    title: "Curved Paver Walkway & Mountain-View Patio",
    location: "Northern Nevada",
    categories: ["Backyard Transformations", "Pavers & Hardscaping", "Xeriscaping"],
    services: ["landscape-construction-design", "pavers-and-hardscaping-services", "decorative-rock", "dirt-work"],
    cover: P + "curved-paver-walkway.webp",
    overview:
      "A sweeping paver walkway leads through river-rock beds to a new paver patio — a low-water backyard layout built to enjoy the mountain views.",
    gallery: [
      { src: P + "curved-paver-walkway.webp", alt: "Curved paver walkway with river rock and mountain backdrop" },
      { src: P + "paver-patio-mountain-view.webp", alt: "Paver patio set into the graded backyard" },
    ],
    tall: true,
  },
  {
    slug: "artificial-turf-backyard",
    title: "Artificial Turf Backyard with Paver Border",
    location: "Northern Nevada",
    categories: ["Artificial Turf", "Backyard Transformations"],
    services: ["artificial-turf", "pavers-and-hardscaping-services", "decorative-rock"],
    cover: P + "artificial-turf-paver-border.webp",
    overview:
      "A water-free green lawn framed by a paver border and river rock, with a paver patio off the back door — finished, clean and easy to maintain.",
    video: "/videos/turf-install-drone.mp4",
    gallery: [
      { src: P + "artificial-turf-paver-border.webp", alt: "Artificial turf with paver border and river rock" },
      { src: P + "turf-install-drone.webp", alt: "Drone view of the finished turf area" },
      { src: P + "turf-install-aerial.webp", alt: "Aerial view of turf, rock and fencing" },
    ],
    tall: true,
  },
  {
    slug: "flagstone-entry-and-boulder-wall",
    title: "Flagstone-Style Entry & Boulder Wall",
    location: "Northern Nevada",
    categories: ["Pavers & Hardscaping", "Retaining Walls"],
    services: ["pavers-and-hardscaping-services", "landscape-construction-design"],
    cover: P + "flagstone-driveway.webp",
    overview:
      "A natural, flagstone-style entry surface curving past large boulders up to the home — hardscape that feels at home in the foothills.",
    video: "/videos/flagstone-driveway.mp4",
    gallery: [
      { src: P + "flagstone-driveway.webp", alt: "Flagstone-style entry with stone steps" },
      { src: P + "flagstone-walkway.webp", alt: "Curving flagstone-style path with boulder border" },
    ],
    tall: true,
  },
  {
    slug: "paver-patio-mountain-view",
    title: "Backyard Paver Patio",
    location: "Northern Nevada",
    categories: ["Pavers & Hardscaping", "Outdoor Living"],
    services: ["pavers-and-hardscaping-services", "dirt-work"],
    cover: P + "paver-patio-mountain-view.webp",
    overview:
      "A generous paver patio set into a freshly graded backyard, connected to the home by a paver path — a ready foundation for outdoor living.",
    gallery: [{ src: P + "paver-patio-mountain-view.webp", alt: "Paver patio and graded yard" }],
  },
  {
    slug: "side-yard-path-and-gate",
    title: "Side Yard Path & Rock Beds",
    location: "Northern Nevada",
    categories: ["Pavers & Hardscaping"],
    services: ["pavers-and-hardscaping-services", "decorative-rock"],
    cover: P + "side-yard-paver-path.webp",
    overview: "A tight side yard turned into a clean paver path with river-rock edges — practical access that looks finished.",
    gallery: [{ src: P + "side-yard-paver-path.webp", alt: "Paver side yard path leading to a gate" }],
    tall: true,
  },
  {
    slug: "front-lawn-care-and-irrigation",
    title: "Front Lawn Care & Irrigation",
    location: "Northern Nevada",
    categories: ["Lawn Care"],
    services: ["lawn-care", "irrigation-systems", "maintenance"],
    cover: P + "front-lawn-irrigation.webp",
    overview: "Regular mowing, edging and a tuned sprinkler system keep this front lawn thick and green through summer.",
    gallery: [{ src: P + "front-lawn-irrigation.webp", alt: "Freshly mowed front lawn with sprinklers" }],
  },
  {
    slug: "desert-rock-landscape",
    title: "Desert Rock Front Landscape",
    location: "Northern Nevada",
    categories: ["Xeriscaping"],
    services: ["decorative-rock", "landscape-construction-design", "planting-and-tree-services"],
    cover: P + "desert-xeriscape-sign.webp",
    overview: "Decorative rock, boulders and drought-tolerant plants create a low-water front landscape suited to the high desert.",
    gallery: [{ src: P + "desert-xeriscape-sign.webp", alt: "Decorative rock landscape with boulders" }],
  },
  {
    slug: "hillside-xeriscape",
    title: "Hillside Water-Wise Landscape",
    location: "Northern Nevada",
    categories: ["Xeriscaping", "Backyard Transformations"],
    services: ["planting-and-tree-services", "decorative-rock", "irrigation-systems"],
    cover: P + "xeriscape-aerial.webp",
    overview: "Drought-tolerant planting, rock and fencing on a hillside lot overlooking the valley.",
    video: "/videos/neighborhood-aerial.mp4",
    gallery: [
      { src: P + "xeriscape-aerial.webp", alt: "Aerial view of hillside planting" },
      { src: P + "neighborhood-aerial.webp", alt: "Aerial view of the property and valley" },
    ],
    tall: true,
  },
];

export const projectCategories: ("All Projects" | ProjectCategory)[] = [
  "All Projects",
  "Backyard Transformations",
  "Pavers & Hardscaping",
  "Artificial Turf",
  "Xeriscaping",
  "Retaining Walls",
  "Outdoor Living",
  "Lawn Care",
  "Commercial Landscaping",
];

/* ------------------------------- Reviews -------------------------------- */
export type Review = {
  name: string;
  rating: number;
  source: "Google";
  quote?: string; // exact customer words only
  summary?: string; // our summary when full text has not yet been imported
  tags: string[];
};

export const reviews: Review[] = [
  {
    name: "Tim Butturini",
    rating: 5,
    source: "Google",
    quote: "Roy and team did an excellent job with our backyard makeover.",
    tags: ["Backyard makeover", "Sod", "Xeriscape"],
  },
  {
    name: "Patricia Dotson",
    rating: 5,
    source: "Google",
    quote: "Their experience in yard work covers every area of yard improvement.",
    tags: ["Yard improvement"],
  },
  {
    name: "Janet Longueira",
    rating: 5,
    source: "Google",
    summary:
      "A repeat customer across two homes for mowing, aeration, dethatching, fertilizing and sprinkler repairs — she highlights quick response and fair pricing.",
    tags: ["Lawn care", "Sprinkler repair"],
  },
  {
    name: "Scott Thrower",
    rating: 5,
    source: "Google",
    summary:
      "Describes Roy and his crew as reliable and professional, and appreciated being able to complete his project in stages to fit his budget.",
    tags: ["Phased project"],
  },
];

/* ---------------------------- Service areas ----------------------------- */
export type Area = {
  slug: string;
  name: string;
  lat: number;
  lng: number;
  zips: string[];
  intro: string;
  notes: string[];
  popular: string[];
};

export const areas: Area[] = [
  {
    slug: "reno",
    name: "Reno",
    lat: 39.5296,
    lng: -119.8138,
    zips: ["89501", "89502", "89503", "89509", "89511", "89512", "89519", "89521", "89523"],
    intro:
      "From older Old Southwest lots to newer homes in South Reno and Somersett, Reno yards range widely in age and style. We build and maintain landscapes across the city.",
    notes: ["Mature trees and older irrigation are common in central neighborhoods.", "Newer subdivisions often have HOA design rules — we help with documentation."],
    popular: ["pavers-and-hardscaping-services", "artificial-turf", "irrigation-systems", "lawn-care"],
  },
  {
    slug: "north-valleys",
    name: "North Valleys",
    lat: 39.6476,
    lng: -119.8743,
    zips: ["89506", "89508"],
    intro:
      "Our home base. Lemmon Valley, Stead, Cold Springs and the surrounding North Valleys see strong wind, open views and plenty of new construction — great places for xeriscape and hardscape.",
    notes: ["Wind and dust make rock and turf popular choices.", "Many new-build backyards start as bare dirt — we handle full transformations."],
    popular: ["landscape-construction-design", "decorative-rock", "artificial-turf", "dirt-work"],
  },
  {
    slug: "sparks",
    name: "Sparks",
    lat: 39.5349,
    lng: -119.7527,
    zips: ["89431", "89434", "89436"],
    intro:
      "From Wingfield Springs to Kiley Ranch, Sparks homeowners trust us for backyard builds, turf, and dependable maintenance.",
    notes: ["HOA communities often require approvals for hardscape and structures.", "Recurring lawn care routes available in many areas."],
    popular: ["artificial-turf", "pavers-and-hardscaping-services", "maintenance", "lawn-care"],
  },
  {
    slug: "spanish-springs",
    name: "Spanish Springs",
    lat: 39.6546,
    lng: -119.7086,
    zips: ["89436", "89441"],
    intro:
      "Larger lots and open views make Spanish Springs a great place for complete outdoor living spaces, paver patios and water-wise landscaping.",
    notes: ["Bigger yards benefit from phased planning.", "Drip irrigation and rock keep water use down."],
    popular: ["landscape-construction-design", "pavers-and-hardscaping-services", "decorative-rock", "irrigation-systems"],
  },
  {
    slug: "verdi",
    name: "Verdi",
    lat: 39.5185,
    lng: -119.9888,
    zips: ["89439"],
    intro: "Rural and foothill properties in Verdi call for practical grading, drainage and natural-looking landscapes.",
    notes: ["Sloped lots often need grading and drainage work.", "Native and drought-tolerant planting suits the setting."],
    popular: ["dirt-work", "planting-and-tree-services", "decorative-rock", "landscape-construction-design"],
  },
  {
    slug: "carson-city",
    name: "Carson City",
    lat: 39.1638,
    lng: -119.7674,
    zips: ["89701", "89702", "89703", "89705", "89706"],
    intro: "We serve Carson City homeowners and businesses with landscape construction, hardscaping and turf installation.",
    notes: ["Contact us to confirm scheduling for maintenance routes.", "Commercial properties welcome."],
    popular: ["pavers-and-hardscaping-services", "artificial-turf", "landscape-construction-design", "decorative-rock"],
  },
  {
    slug: "dayton",
    name: "Dayton",
    lat: 39.2371,
    lng: -119.5927,
    zips: ["89403"],
    intro: "Dayton's growing neighborhoods and open lots are ideal for xeriscape, rock and complete backyard builds.",
    notes: ["New construction yards often start from bare ground.", "Wind-resistant, low-water designs recommended."],
    popular: ["landscape-construction-design", "decorative-rock", "artificial-turf", "dirt-work"],
  },
  {
    slug: "incline-village",
    name: "Incline Village",
    lat: 39.2513,
    lng: -119.9727,
    zips: ["89450", "89451", "89452"],
    intro:
      "Lake Tahoe properties come with unique terrain, snow loads and regulations. We help Incline Village owners with landscaping, hardscape and seasonal services.",
    notes: ["Tahoe-area projects may require additional permitting — we'll discuss requirements.", "Snow and ice services available; ask about coverage."],
    popular: ["pavers-and-hardscaping-services", "planting-and-tree-services", "maintenance", "landscape-construction-design"],
  },
];

/* --------------------------------- FAQ ---------------------------------- */
export const faqs: { q: string; a: string }[] = [
  {
    q: "What landscaping services do you offer?",
    a: "We design, build and maintain outdoor spaces: landscape construction & design, pavers and hardscaping, artificial turf, decorative rock, planting and trees, irrigation, dirt work, pergolas, outdoor kitchens, fire and water features, lawn care, property maintenance and quick services.",
  },
  { q: "Are you licensed and insured?", a: "Yes. Apex Landscaping LLC is licensed and insured. Ask us for documentation with your proposal." },
  { q: "Do you offer free estimates?", a: "Yes. Request a free estimate online or call (775) 815-7135 to schedule an on-site consultation." },
  {
    q: "What areas do you serve?",
    a: "Reno, the North Valleys, Sparks, Spanish Springs, Verdi, Carson City, Dayton and Incline Village. Outside these areas? Contact us — we may still be able to help.",
  },
  { q: "Do you work with HOAs?", a: "Yes. We work with homeowners in HOA communities as well as HOA-managed properties." },
  {
    q: "Can you assist with HOA approval documentation?",
    a: "Yes. We can help you prepare the plans and material information your HOA asks for before work begins.",
  },
  {
    q: "Do you offer warranties?",
    a: "Warranty coverage depends on the type of work and materials. Any warranty terms will be provided in writing with your proposal.",
  },
  { q: "Do you provide residential and commercial services?", a: "Yes — we serve homeowners, HOAs and commercial properties." },
  { q: "Can you install artificial turf?", a: "Yes. We install artificial turf for backyards, side yards, pet areas and commercial spaces." },
  { q: "Do you offer xeriscaping?", a: "Yes. Water-wise design with rock, drought-tolerant plants, drip irrigation and turf is one of our specialties." },
  { q: "Do you provide recurring lawn maintenance?", a: "Yes. We offer recurring lawn care and property maintenance plans." },
  {
    q: "How do I schedule a consultation?",
    a: "Submit an estimate request online, or call or text (775) 815-7135. We'll contact you to confirm a consultation time.",
  },
  {
    q: "How do I pay my invoices?",
    a: "Existing customers can view and pay invoices online through our secure Client Hub (powered by Jobber) using the Client Login button.",
  },
  {
    q: "Are financing options available?",
    a: "Customers can inquire about available financing options for qualifying landscaping projects. Visit our Financing page or ask during your consultation.",
  },
  {
    q: "How do I sign up for lawn care?",
    a: "Request an estimate and choose Lawn Maintenance, or call us. We'll confirm your property is on our route and set up your schedule.",
  },
  {
    q: "How long will my landscaping project take?",
    a: "It depends on the project's size, scope, materials and weather. We'll give you an estimated timeline with your proposal.",
  },
];

/* ---------------------------- Promotions -------------------------------- */
/** Seasonal campaigns. No discounts are published unless approved by the owner. */
export const promotions: { id: string; months: number[]; eyebrow: string; title: string; text: string; cta: string; href: string }[] = [
  { id: "spring", months: [2, 3, 4], eyebrow: "Spring", title: "Get your landscape spring-ready", text: "Cleanups, aeration, dethatching and sprinkler start-ups before the growing season.", cta: "Book spring service", href: "/estimate?service=Lawn%20maintenance" },
  { id: "summer", months: [5, 6, 7], eyebrow: "Summer", title: "Summer backyard transformations", text: "Pavers, pergolas and outdoor living spaces built for long Nevada evenings.", cta: "Plan your backyard", href: "/estimator" },
  { id: "fall", months: [8, 9, 10], eyebrow: "Fall", title: "Fall property cleanups", text: "Leaf cleanup, aeration and planting while the weather is ideal.", cta: "Schedule a cleanup", href: "/estimate" },
  { id: "winter", months: [11, 0, 1], eyebrow: "Winter", title: "Snow & ice services — and next season's plans", text: "Keep walkways safe this winter, and lock in design time for spring projects before the rush.", cta: "Ask about winter services", href: "/services/maintenance" },
];
