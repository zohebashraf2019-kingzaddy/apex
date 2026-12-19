export type ServiceGroup = "Design & Build" | "Green Spaces & Water" | "Care & Maintenance";

export type Service = {
  slug: string;
  name: string;
  group: ServiceGroup;
  short: string;
  heroTitle: string;
  heroText: string;
  image: string;
  /** true when the imagery is a promotional concept rendering, not a completed Apex project */
  concept?: boolean;
  gallery: { src: string; alt: string; concept?: boolean }[];
  overview: string[];
  includes: string[];
  benefits: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  related: string[];
  /** service items still waiting on owner confirmation */
  pending?: string;
};

const P = "/images/projects/";
const C = "/images/concept/";

export const services: Service[] = [
  {
    slug: "landscape-construction-design",
    name: "Landscape Construction & Design",
    group: "Design & Build",
    short: "Complete front and backyard transformations, planned and built by one accountable team.",
    heroTitle: "Landscapes designed for how you actually live outdoors.",
    heroText:
      "From a bare dirt lot to a finished backyard, we plan the layout, grade the site, and build every layer of your new landscape.",
    image: P + "curved-paver-walkway.webp",
    gallery: [
      { src: P + "curved-paver-walkway.webp", alt: "Curved paver walkway through decorative river rock with mountain views" },
      { src: P + "paver-patio-mountain-view.webp", alt: "New paver patio set into a freshly graded backyard" },
      { src: P + "artificial-turf-paver-border.webp", alt: "Backyard with artificial turf bordered by pavers and river rock" },
    ],
    overview: [
      "Good landscapes start with a plan. We walk your property with you, talk through how you want to use the space, and look closely at the things that matter in Northern Nevada — slope, drainage, sun exposure, wind, water use and HOA requirements.",
      "Then our crew builds it. Grading, irrigation, hardscape, rock, turf or sod and planting are handled by the same team, so the pieces fit together and you have one point of contact from the first visit to the final walkthrough.",
    ],
    includes: [
      "Custom landscape design",
      "Complete backyard transformations",
      "Front yard renovations",
      "Residential landscaping",
      "Commercial landscaping",
      "Xeriscaping",
      "Sod installation",
      "Outdoor living design",
      "HOA documentation assistance",
    ],
    benefits: [
      { title: "One accountable team", text: "Design, site prep, hardscape and planting under one roof — no juggling subcontractors." },
      { title: "Built for the high desert", text: "Material and plant choices that hold up to freeze-thaw winters, dry summers and wind." },
      { title: "Phased to your budget", text: "Large projects can be planned in stages so you can build at a pace that fits." },
    ],
    faqs: [
      { q: "Can you help with HOA approval?", a: "Yes. We can help you prepare the documentation your HOA asks for, such as a layout and material list, before work begins." },
      { q: "Do I need a full design before getting a quote?", a: "No. Start with a free estimate request. We'll visit, talk through ideas and put together a plan and proposal from there." },
      { q: "Can a large project be done in phases?", a: "Often, yes. Many customers start with grading, irrigation and hardscape, then add turf, planting or outdoor living features later." },
    ],
    related: ["pavers-and-hardscaping-services", "artificial-turf", "irrigation-systems"],
  },
  {
    slug: "pavers-and-hardscaping-services",
    name: "Pavers and Hardscaping Services",
    group: "Design & Build",
    short: "Paver patios, walkways, driveways, retaining walls and curbing built on a proper base.",
    heroTitle: "Hardscapes that stay level, season after season.",
    heroText:
      "Paver patios, walkways, driveways and walls installed on a compacted base built for Northern Nevada's freeze-thaw cycles.",
    image: P + "paver-patio-mountain-view.webp",
    gallery: [
      { src: P + "paver-patio-mountain-view.webp", alt: "Large paver patio with mountain views" },
      { src: P + "side-yard-paver-path.webp", alt: "Side yard paver path through a wooden gate" },
      { src: P + "paver-walkway-after.webp", alt: "Curved paver walkway along a home after installation" },
      { src: P + "flagstone-driveway.webp", alt: "Flagstone-style hardscape entry with boulders" },
    ],
    overview: [
      "A paver surface is only as good as what's underneath it. We excavate, lay and compact the base, set edge restraint, and finish joints so your patio, walkway or driveway stays flat and tight.",
      "Hardscape is also where a yard gets its structure — the paths that tie spaces together, the walls that hold a slope, and the patio where everyone ends up. We'll help you choose colors, patterns and borders that suit your home.",
    ],
    includes: [
      "Paver patios",
      "Paver driveways",
      "Walkways",
      "Retaining walls",
      "Decorative curbing",
      "Custom concrete",
      "Outdoor entertainment spaces",
      "Decorative stonework",
    ],
    benefits: [
      { title: "Proper base prep", text: "Excavation, base material and compaction done right — the part you never see, and the part that matters most." },
      { title: "Clean, crisp lines", text: "Soldier-course borders, curves and cuts finished with care." },
      { title: "Low maintenance", text: "Individual pavers can be lifted and reset if ever needed — no large slab cracks." },
    ],
    faqs: [
      { q: "Pavers or concrete — which is better?", a: "Both have a place. Pavers offer more design options and can be repaired piece by piece; concrete can be more economical for large, simple areas. We'll talk through the trade-offs at your consultation." },
      { q: "Do you build retaining walls?", a: "Yes. Tell us about the slope and height you're working with so we can plan the right approach on site." },
      { q: "Can you add a walkway to an existing yard?", a: "Absolutely — side-yard paths and front walkways are some of our most popular smaller projects." },
    ],
    related: ["fire-features", "outdoor-kitchen", "decorative-rock"],
  },
  {
    slug: "lawn-care",
    name: "Lawn Care",
    group: "Care & Maintenance",
    short: "Mowing, fertilization, aeration, dethatching and seasonal care for healthy turf.",
    heroTitle: "A healthier lawn without the weekend work.",
    heroText:
      "Recurring mowing and seasonal treatments that keep your grass thick, green and ready for summer.",
    image: P + "front-lawn-irrigation.webp",
    gallery: [
      { src: P + "front-lawn-irrigation.webp", alt: "Freshly cut front lawn with sprinklers running" },
      { src: P + "maintenance-trailer.webp", alt: "Apex Landscaping equipment trailer with commercial mowers" },
    ],
    overview: [
      "Lawns in the Truckee Meadows work hard — short springs, hot dry summers and cold winters. Consistent mowing and the right seasonal treatments make the difference between thin, patchy grass and a lawn you're proud of.",
      "Join our lawn care route for regular service, or book individual treatments like aeration and dethatching when your lawn needs a reset.",
    ],
    includes: [
      "Lawn mowing",
      "Fertilization",
      "Weed control",
      "Lawn aeration",
      "Dethatching",
      "Lawn restoration",
      "Seasonal lawn care",
    ],
    benefits: [
      { title: "Reliable schedule", text: "A consistent route so your lawn is cared for on time, every time." },
      { title: "Commercial equipment", text: "Well-maintained professional mowers and aerators." },
      { title: "One call for everything", text: "Sprinkler issues spotted during service can be handled by the same team." },
    ],
    faqs: [
      { q: "How do I sign up for lawn care?", a: "Request an estimate or call (775) 815-7135. We'll confirm your property is on or near our route and set up your schedule." },
      { q: "When should I aerate?", a: "Spring and fall are typically the best times in Northern Nevada. We'll recommend timing based on your lawn's condition." },
      { q: "How do I pay for recurring service?", a: "Existing customers can view invoices and pay online through our secure Client Hub." },
    ],
    related: ["maintenance", "irrigation-systems", "quick-services"],
  },
  {
    slug: "water-features",
    name: "Water Features",
    group: "Design & Build",
    short: "Custom water features designed and installed to bring movement and sound to your yard.",
    heroTitle: "The calm of moving water, right outside your door.",
    heroText: "Custom water feature design and installation, planned around your space and how you want it to feel.",
    image: C + "estate-aerial.webp",
    concept: true,
    gallery: [{ src: C + "estate-aerial.webp", alt: "Concept rendering of a landscaped desert estate", concept: true }],
    overview: [
      "A water feature turns a yard into a retreat — it masks street noise, draws birds and gives the eye somewhere to rest. We'll help you choose a feature that fits the scale of your space and the amount of upkeep you want.",
      "Every water feature is planned with the rest of your landscape: power, water supply, surrounding hardscape and planting all considered together.",
    ],
    includes: [
      "Custom water feature design",
      "Water feature installation",
      "Integration with patios and planting beds",
      "Feature types confirmed during consultation",
    ],
    pending: "Specific feature types (fountains, waterfalls, ponds) to be confirmed by Apex Landscaping before launch.",
    benefits: [
      { title: "Designed to fit", text: "Sized and placed to complement your patio, plantings and views." },
      { title: "Planned infrastructure", text: "Water and power needs considered up front, not as an afterthought." },
      { title: "Part of the whole", text: "Built alongside your hardscape and planting for a finished look." },
    ],
    faqs: [
      { q: "What kinds of water features do you build?", a: "Tell us what you have in mind and we'll discuss what's possible for your property at the on-site consultation." },
      { q: "Can a water feature be added to an existing patio?", a: "Often, yes. We'll look at space, access to power and water, and drainage during your visit." },
    ],
    related: ["fire-features", "pavers-and-hardscaping-services", "planting-and-tree-services"],
  },
  {
    slug: "fire-features",
    name: "Fire Features",
    group: "Design & Build",
    short: "Custom fire pits and gathering spaces that extend your evenings outdoors.",
    heroTitle: "Gather around the fire on cool Nevada nights.",
    heroText: "Custom fire pits and fire features built into patios designed for conversation.",
    image: C + "fire-pit.webp",
    concept: true,
    gallery: [{ src: C + "fire-pit.webp", alt: "Concept rendering of a modern fire pit on a paver patio", concept: true }, { src: C + "pergola-fire-kitchen.webp", alt: "Concept rendering of a complete outdoor living space", concept: true }],
    overview: [
      "High-desert evenings cool off fast. A fire feature makes your patio usable well into the evening and turns it into the place everyone gathers.",
      "We design the fire feature together with the patio around it — seating layout, clearances, materials and lighting — so it feels built-in, not dropped in.",
    ],
    includes: ["Custom fire pits", "Outdoor gathering spaces", "Decorative fire features", "Integrated patio designs"],
    benefits: [
      { title: "Built into the design", text: "Fire features integrated with pavers, walls and seating." },
      { title: "Matching materials", text: "Stone and block selected to match your patio and home." },
      { title: "Longer outdoor season", text: "Enjoy your backyard in spring and fall evenings." },
    ],
    faqs: [
      { q: "Wood-burning or gas?", a: "We'll discuss options, local rules and your preferences at the consultation." },
      { q: "Can you add a fire pit to my existing patio?", a: "In many cases, yes. We'll check space, clearances and the existing surface on site." },
    ],
    related: ["pergola", "outdoor-kitchen", "pavers-and-hardscaping-services"],
  },
  {
    slug: "planting-and-tree-services",
    name: "Planting and Tree Services",
    group: "Green Spaces & Water",
    short: "Trees, shrubs and garden beds selected to thrive in the high desert.",
    heroTitle: "Plants chosen to thrive at 4,500 feet.",
    heroText: "Tree planting, shrubs, garden beds and drought-tolerant plant selections suited to Northern Nevada.",
    image: P + "xeriscape-aerial.webp",
    gallery: [
      { src: P + "xeriscape-aerial.webp", alt: "Aerial view of a drought-tolerant planted landscape" },
      { src: P + "neighborhood-aerial.webp", alt: "Aerial view over a landscaped hillside neighborhood" },
    ],
    overview: [
      "The right plant in the right place saves water, time and replacement costs. We select trees, shrubs and perennials that handle our dry air, alkaline soils and cold winters.",
      "From a single shade tree to complete garden bed design, we'll plant with proper spacing, soil preparation and irrigation so your landscape fills in beautifully.",
    ],
    includes: [
      "Tree planting",
      "Shrub installation",
      "Decorative plants",
      "Garden bed design",
      "Tree care, trimming and removals",
      "Drought-tolerant landscaping",
      "Native plant options",
    ],
    benefits: [
      { title: "Climate-smart choices", text: "Plants that suit Northern Nevada's soils, sun and winters." },
      { title: "Proper installation", text: "Correct depth, soil prep and irrigation for a strong start." },
      { title: "Water-wise design", text: "Drought-tolerant and native options that cut water use." },
    ],
    faqs: [
      { q: "When is the best time to plant?", a: "Spring and early fall are usually ideal. We'll recommend timing for the plants you choose." },
      { q: "Do you remove trees?", a: "Ask us about tree trimming, removals and stump work — we'll confirm the scope at your consultation." },
    ],
    related: ["irrigation-systems", "decorative-rock", "landscape-construction-design"],
  },
  {
    slug: "maintenance",
    name: "Maintenance",
    group: "Care & Maintenance",
    short: "Residential and commercial upkeep, seasonal cleanups and snow & ice removal.",
    heroTitle: "Your property, cared for year-round.",
    heroText:
      "Recurring maintenance plans, seasonal cleanups and winter snow & ice services for homes and businesses.",
    image: P + "maintenance-trailer.webp",
    gallery: [
      { src: P + "maintenance-trailer.webp", alt: "Organized maintenance trailer with commercial mowers and tools" },
      { src: P + "front-lawn-irrigation.webp", alt: "Well-kept front yard and lawn" },
    ],
    overview: [
      "A landscape is an investment — regular maintenance protects it. Our crews keep lawns, beds, rock areas and hardscapes clean and healthy throughout the year.",
      "For businesses and HOAs, consistent upkeep keeps your property looking professional for customers and residents. In winter, we offer snow and ice removal to keep walkways and entries safe.",
    ],
    includes: [
      "Residential property maintenance",
      "Commercial property maintenance",
      "Seasonal cleanups",
      "Weed management",
      "Landscape upkeep",
      "Snow and ice removal",
      "Recurring maintenance plans",
    ],
    benefits: [
      { title: "Year-round coverage", text: "Spring cleanups through winter snow service." },
      { title: "Residential & commercial", text: "Plans for single homes, HOAs and commercial properties." },
      { title: "Easy billing", text: "View visits, invoices and payments through the Client Hub." },
    ],
    faqs: [
      { q: "Do you offer snow removal?", a: "Yes — ask about snow and ice removal for your home or business when you request an estimate." },
      { q: "Can you maintain commercial properties?", a: "Yes. We provide recurring maintenance for commercial properties and can tailor a plan to your site." },
    ],
    related: ["lawn-care", "quick-services", "irrigation-systems"],
  },
  {
    slug: "quick-services",
    name: "Quick Services",
    group: "Care & Maintenance",
    short: "Fast help for smaller jobs: sprinkler repairs, minor yard fixes and touch-ups.",
    heroTitle: "Small job? We're happy to help.",
    heroText:
      "Broken sprinkler, a messy bed, a quick yard refresh — tell us what you need and we'll get you on the schedule.",
    image: P + "side-yard-paver-path.webp",
    gallery: [
      { src: P + "side-yard-paver-path.webp", alt: "Tidy side yard paver path" },
      { src: P + "front-lawn-irrigation.webp", alt: "Sprinklers watering a front lawn" },
    ],
    overview: [
      "Not every project is a full renovation. Quick Services is for the smaller tasks that still deserve professional work — sprinkler repairs, minor yard improvements, debris cleanup and similar jobs.",
      "Send us a few photos with your request and we can often give you a faster answer on scope and scheduling.",
    ],
    includes: [
      "Sprinkler repairs",
      "Broken water pipe fixes",
      "Minor yard improvements",
      "Debris removal",
      "Bed cleanups and touch-ups",
      "Other approved small services",
    ],
    benefits: [
      { title: "Fast scheduling", text: "Smaller jobs fit between larger projects." },
      { title: "Photos speed things up", text: "Upload pictures with your request for a quicker response." },
      { title: "Same pro crew", text: "Quick jobs get the same care as full builds." },
    ],
    faqs: [
      { q: "Is there a minimum job size?", a: "Call or send a request with photos and we'll let you know how we can help." },
      { q: "How quickly can you come out?", a: "It depends on the season and schedule. We'll confirm timing when we respond." },
    ],
    related: ["irrigation-systems", "maintenance", "lawn-care"],
  },
  {
    slug: "outdoor-kitchen",
    name: "Outdoor Kitchen",
    group: "Design & Build",
    short: "Custom outdoor cooking and entertaining spaces built into your hardscape.",
    heroTitle: "Cook, gather and entertain — outside.",
    heroText: "Custom outdoor kitchens designed as part of a complete outdoor living space.",
    image: C + "outdoor-kitchen.webp",
    concept: true,
    gallery: [{ src: C + "outdoor-kitchen.webp", alt: "Concept rendering of a built-in outdoor kitchen", concept: true }, { src: C + "pergola-fire-kitchen.webp", alt: "Concept rendering of a complete outdoor living space", concept: true }],
    overview: [
      "An outdoor kitchen makes your backyard the place to be. We plan the layout around how you cook and entertain — prep space, serving areas and seating that work together.",
      "Design options can include built-in grill areas, outdoor countertops, seating and integrated hardscaping, finalized together at your consultation.",
    ],
    includes: ["Built-in grill areas", "Outdoor countertops", "Seating areas", "Integrated hardscaping"],
    pending: "Specific appliance and countertop options to be confirmed by Apex Landscaping.",
    benefits: [
      { title: "Designed for flow", text: "Cooking, serving and seating zones that make sense." },
      { title: "Matches your patio", text: "Built with the same materials as surrounding hardscape." },
      { title: "Pairs with shade & fire", text: "Combine with a pergola or fire feature for a complete space." },
    ],
    faqs: [
      { q: "Can you add an outdoor kitchen to an existing patio?", a: "Possibly — we'll evaluate the existing surface, space and utilities on site." },
      { q: "Do you handle the whole backyard around it?", a: "Yes. Outdoor kitchens are often part of a larger outdoor living project we design and build together." },
    ],
    related: ["pergola", "fire-features", "pavers-and-hardscaping-services"],
  },
  {
    slug: "pergola",
    name: "Pergola",
    group: "Design & Build",
    short: "Custom pergolas and shade structures that make summer patios usable.",
    heroTitle: "Shade that turns a patio into a room.",
    heroText: "Custom pergolas and outdoor shade structures for patios and entertaining areas.",
    image: C + "pergola-structure.webp",
    concept: true,
    gallery: [{ src: C + "pergola-structure.webp", alt: "Concept rendering of a wood pergola with string lights", concept: true }, { src: C + "pergola-fire-kitchen.webp", alt: "Concept rendering of a complete outdoor living space", concept: true }],
    overview: [
      "Reno summers are bright and hot. A pergola gives you comfortable shade, defines your outdoor living space and creates a frame for lights, plants and furniture.",
      "We size and place your pergola to suit your patio, your home's architecture and the angle of the afternoon sun.",
    ],
    includes: ["Custom pergolas", "Outdoor shade structures", "Patio enhancements", "Outdoor entertainment areas"],
    benefits: [
      { title: "Real shade", text: "Make your patio comfortable on summer afternoons." },
      { title: "Defined space", text: "Creates an outdoor room for dining or lounging." },
      { title: "Ready for lighting", text: "A natural frame for string lights and fans." },
    ],
    faqs: [
      { q: "Can a pergola go on pavers?", a: "Yes, in many cases. Footings and attachment are planned during the design phase." },
      { q: "Do I need HOA approval?", a: "Many HOAs require it for structures. We can help you prepare the documentation." },
    ],
    related: ["outdoor-kitchen", "fire-features", "pavers-and-hardscaping-services"],
  },
  {
    slug: "decorative-rock",
    name: "Decorative Rock",
    group: "Green Spaces & Water",
    short: "Rock, gravel and boulder landscaping for clean, low-water yards.",
    heroTitle: "Low-water, low-maintenance — and beautiful.",
    heroText: "Decorative rock, gravel, boulders and rock gardens that fit the high-desert landscape.",
    image: P + "desert-xeriscape-sign.webp",
    gallery: [
      { src: P + "desert-xeriscape-sign.webp", alt: "Desert landscape with decorative rock and boulders" },
      { src: P + "curved-paver-walkway.webp", alt: "River rock beds framing a paver walkway" },
      { src: P + "artificial-turf-paver-border.webp", alt: "River rock surrounding artificial turf" },
    ],
    overview: [
      "Decorative rock is one of the most practical choices for Northern Nevada yards. It saves water, controls dust and weeds, and gives your landscape a clean, finished look.",
      "We'll help you choose rock size and color, plan bed edges and transitions, and prepare the ground properly so your rock stays put.",
    ],
    includes: [
      "Decorative rock installation",
      "Gravel landscaping",
      "Rock garden designs",
      "Boulder placement",
      "Xeriscaping",
      "Low-maintenance landscape improvements",
    ],
    benefits: [
      { title: "Saves water", text: "Replace thirsty areas with attractive, low-water rock." },
      { title: "Fewer weeds", text: "Proper ground prep and placement for cleaner beds." },
      { title: "Fits the region", text: "Colors and textures that suit the Sierra foothills." },
    ],
    faqs: [
      { q: "What rock options are available?", a: "We'll review sizes and colors with you during the consultation based on your style and budget." },
      { q: "Can you combine rock with turf or plants?", a: "Yes — most of our yards mix rock with turf, pavers and drought-tolerant plants." },
    ],
    related: ["artificial-turf", "planting-and-tree-services", "landscape-construction-design"],
  },
  {
    slug: "dirt-work",
    name: "Dirt Work",
    group: "Design & Build",
    short: "Grading, site and soil preparation and drainage improvements.",
    heroTitle: "Every great landscape starts with the ground.",
    heroText: "Grading, site preparation and drainage work that sets your project up to last.",
    image: P + "paver-walkway-before.webp",
    gallery: [
      { src: P + "paver-walkway-before.webp", alt: "Site before landscaping, showing dirt and gravel" },
      { src: P + "paver-patio-mountain-view.webp", alt: "Graded backyard with new paver patio" },
      { src: C + "paver-install.webp", alt: "Concept image of paver base preparation", concept: true },
    ],
    overview: [
      "Water should move away from your home, not toward it. Proper grading and drainage protect your foundation, prevent erosion and keep patios and turf from settling.",
      "Our dirt work includes clearing, rough and finish grading, soil preparation and drainage improvements — the groundwork for everything that comes next.",
    ],
    includes: [
      "Landscape grading",
      "Ground preparation",
      "Site preparation",
      "Soil preparation",
      "Drainage improvements",
    ],
    benefits: [
      { title: "Protects your home", text: "Grading that directs water away from foundations." },
      { title: "Prevents settling", text: "Properly prepared ground under turf and hardscape." },
      { title: "Clean start", text: "Clearing and preparation before any new install." },
    ],
    faqs: [
      { q: "I have water pooling near my house — can you help?", a: "Yes. We'll look at grading and drainage on site and recommend a fix." },
      { q: "Do you do dirt work as a standalone service?", a: "Yes, or as the first phase of a larger landscape project." },
    ],
    related: ["landscape-construction-design", "pavers-and-hardscaping-services", "irrigation-systems"],
  },
  {
    slug: "irrigation-systems",
    name: "Irrigation Systems",
    group: "Green Spaces & Water",
    short: "Sprinkler and drip installation, repairs and water-efficient upgrades.",
    heroTitle: "Water exactly where it's needed.",
    heroText: "Irrigation installation, sprinkler and drip systems, repairs and water-efficient upgrades.",
    image: P + "front-lawn-irrigation.webp",
    gallery: [
      { src: P + "front-lawn-irrigation.webp", alt: "Sprinkler heads watering a healthy front lawn" },
      { src: P + "xeriscape-aerial.webp", alt: "Drip-irrigated drought-tolerant planting" },
    ],
    overview: [
      "In the high desert, irrigation is what keeps a landscape alive. A well-designed system gives lawns and plants what they need without wasting water.",
      "We install new sprinkler and drip systems, repair broken lines and heads, and upgrade older systems for better coverage and efficiency.",
    ],
    includes: [
      "Irrigation installation",
      "Sprinkler installation",
      "Sprinkler repair",
      "Drip irrigation",
      "Smart, water-efficient irrigation solutions",
      "Irrigation maintenance",
    ],
    benefits: [
      { title: "Even coverage", text: "Fewer dry spots and less overspray onto sidewalks." },
      { title: "Lower water bills", text: "Drip zones and efficient scheduling cut waste." },
      { title: "Fast repairs", text: "Broken heads and lines fixed before plants suffer." },
    ],
    faqs: [
      { q: "Can you fix a broken sprinkler?", a: "Yes — sprinkler repairs are one of our most common Quick Services." },
      { q: "Should I switch beds to drip?", a: "Drip is usually the most efficient way to water shrubs and beds. We'll recommend zones at your visit." },
    ],
    related: ["lawn-care", "planting-and-tree-services", "quick-services"],
  },
  {
    slug: "artificial-turf",
    name: "Artificial Turf",
    group: "Green Spaces & Water",
    short: "Green, water-free lawns for homes and businesses — installed clean and tight.",
    heroTitle: "Green all year. No mowing. No watering.",
    heroText: "Professional artificial turf installation for residential and commercial properties.",
    image: P + "artificial-turf-paver-border.webp",
    gallery: [
      { src: P + "artificial-turf-paver-border.webp", alt: "Artificial turf framed by a paver border and river rock" },
      { src: P + "turf-install-drone.webp", alt: "Aerial view of a finished artificial turf installation" },
      { src: P + "turf-install-aerial.webp", alt: "Drone view of a narrow side-yard turf installation" },
    ],
    overview: [
      "Artificial turf gives you a green, usable lawn without the water bill or the mowing. It's a popular choice for backyards, side yards, pet areas and commercial frontage across Northern Nevada.",
      "Installation quality is everything: base preparation, compaction, seams and edges determine how turf looks and drains for years. We often frame turf with pavers or curbing for a crisp, finished edge.",
    ],
    includes: [
      "Artificial grass installation",
      "Low-maintenance lawn alternatives",
      "Residential turf",
      "Commercial turf",
      "Water-conscious landscape solutions",
      "Paver and curb borders",
    ],
    benefits: [
      { title: "Saves water", text: "No irrigation needed for turf areas." },
      { title: "Always green", text: "A clean look through summer heat and winter dormancy." },
      { title: "Crisp edges", text: "Paver borders and proper seaming for a finished install." },
    ],
    faqs: [
      { q: "Is artificial turf good for pets?", a: "Many customers use turf for pet areas. We'll discuss turf and infill options that fit your needs." },
      { q: "How long does installation take?", a: "It depends on size and site prep. We'll give you a timeline with your proposal." },
    ],
    related: ["decorative-rock", "pavers-and-hardscaping-services", "landscape-construction-design"],
  },
];

export const serviceGroups: { name: ServiceGroup; text: string; slugs: string[] }[] = [
  {
    name: "Design & Build",
    text: "Construction, hardscapes and outdoor living",
    slugs: [
      "landscape-construction-design",
      "pavers-and-hardscaping-services",
      "pergola",
      "outdoor-kitchen",
      "fire-features",
      "water-features",
      "dirt-work",
    ],
  },
  {
    name: "Green Spaces & Water",
    text: "Turf, planting, rock and irrigation",
    slugs: ["artificial-turf", "planting-and-tree-services", "decorative-rock", "irrigation-systems"],
  },
  {
    name: "Care & Maintenance",
    text: "Lawn care, upkeep and quick fixes",
    slugs: ["lawn-care", "maintenance", "quick-services"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
