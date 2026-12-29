export type ServiceSlug =
  | "software-development"
  | "app-development"
  | "website-development"
  | "seo"
  | "digital-marketing";

export type GoalId = "get-found" | "win-enquiries" | "run-team";

export interface GoalOption {
  id: GoalId;
  label: string;
  shortLabel: string;
  signalName: string;
  accentHex: string;
  summary: string;
  serviceSlugs: ServiceSlug[];
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceDefinition {
  number: string;
  slug: ServiceSlug;
  panelCode: "WEB" | "APP" | "OPS" | "ADS" | "SEO";
  name: string;
  shortName: string;
  accent: string;
  textOnAccent: string;
  headline: string;
  summary: string;
  problem: string;
  deliverables: string[];
  sampleTitle: string;
  sampleDescription: string;
  faqs: ServiceFaq[];
}

export interface ConceptItem {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  accent: string;
  textOnAccent: string;
  problem: string;
  description: string;
  services: ServiceSlug[];
  previewKind: "iris" | "hours" | "field" | "tilt" | "wave" | "zing" | "arc";
}

export interface SalonLayer {
  id: "site" | "booking" | "team" | "seo" | "ads";
  label: string;
  shortSummary: string;
  toast: string;
  accent: string;
  serviceSlug: ServiceSlug;
  dependsOn?: "site";
}

export const GOALS: GoalOption[] = [
  {
    id: "get-found",
    label: "Get found",
    shortLabel: "Coral · Get found",
    signalName: "Coral bloom",
    accentHex: "#FF5539",
    summary: "SEO, Google Business Profile and ads so nearby customers see you first.",
    serviceSlugs: ["seo", "digital-marketing"],
  },
  {
    id: "win-enquiries",
    label: "Win enquiries",
    shortLabel: "Yellow · Win enquiries",
    signalName: "Yellow bloom",
    accentHex: "#FFDD50",
    summary: "Websites, online booking and lead capture that convert clicks into calls.",
    serviceSlugs: ["website-development", "app-development"],
  },
  {
    id: "run-team",
    label: "Run the team",
    shortLabel: "Lime · Run the team",
    signalName: "Lime bloom",
    accentHex: "#D8FF41",
    summary: "Apps, custom CRM and daily staff attendance in one working system.",
    serviceSlugs: ["software-development", "app-development"],
  },
];

export const SERVICES: ServiceDefinition[] = [
  {
    number: "01",
    slug: "software-development",
    panelCode: "OPS",
    name: "Software Development",
    shortName: "Software",
    accent: "#BDABFF",
    textOnAccent: "#081943",
    headline: "One place for leads, jobs and staff attendance.",
    summary: "Custom CRM, staff attendance, lead routing and dashboards built around how your team actually works.",
    problem:
      "Enquiries sit in personal WhatsApp chats, follow-ups slip when a salesperson is off, and attendance is tracked on paper or separate spreadsheets.",
    deliverables: [
      "Custom CRM and enquiry status board",
      "Role-based staff attendance and shift clock-in",
      "Automated lead routing and follow-up reminders",
      "Owner dashboard for daily jobs and pending callbacks",
    ],
    sampleTitle: "Daily operations console",
    sampleDescription: "Live lead queue, callback owner and staff clock-in state in one view.",
    faqs: [
      {
        question: "Do we have to change how our staff already work?",
        answer:
          "No. We map your current registers, WhatsApp follow-ups and shift rules first, then build a clean screen your team can use in minutes.",
      },
      {
        question: "Can attendance connect with customer bookings or jobs?",
        answer:
          "Yes. Shifts and clock-ins can sit alongside appointment slots or service tickets so unassigned gaps are caught early.",
      },
      {
        question: "Who owns the software and data?",
        answer:
          "Your business owns the custom codebase, domain setup and customer data. Everything is handed over clearly at launch.",
      },
    ],
  },
  {
    number: "02",
    slug: "app-development",
    panelCode: "APP",
    name: "App Development",
    shortName: "Apps",
    accent: "#FFDD50",
    textOnAccent: "#081943",
    headline: "Customer booking and staff tools in their pocket.",
    summary: "Mobile booking flows, push or WhatsApp-linked notifications and tidy staff companion tools.",
    problem:
      "Repeat customers call just to ask for free slots, while field or floor staff have no clean way to check today's schedule or mark tasks done.",
    deliverables: [
      "Mobile booking and rescheduling flows",
      "Appointment reminders and status notifications",
      "Staff shift schedule and quick clock-in screen",
      "Shared backend synced with your website and CRM",
    ],
    sampleTitle: "Pocket booking & shift app",
    sampleDescription: "Pick a slot as a customer or toggle to your daily staff schedule.",
    faqs: [
      {
        question: "Should we launch on iOS and Android or start as a web app?",
        answer:
          "During discovery we check whether a fast installable web app or store-listed native app fits your budget and customer habits best.",
      },
      {
        question: "Can customers book without creating a long account?",
        answer:
          "Yes. We keep booking light so a returning visitor picks a service, selects a time and confirms in a few taps.",
      },
      {
        question: "Do you guarantee store approval timelines?",
        answer:
          "We prepare store builds and guidelines carefully, and we confirm scope before work starts without promising third-party review timelines.",
      },
    ],
  },
  {
    number: "03",
    slug: "website-development",
    panelCode: "WEB",
    name: "Website Development",
    shortName: "Websites",
    accent: "#D8FF41",
    textOnAccent: "#081943",
    headline: "A website that turns visits into enquiries.",
    summary: "Fast mobile-first business sites, e-commerce catalogues, smart enquiry forms and WhatsApp enquiry flows.",
    problem:
      "Many local business websites look slow on a phone, hide the service list or make it hard to ask for a quote or book a visit.",
    deliverables: [
      "Mobile-first business website or service catalogue",
      "Structured enquiry forms and WhatsApp handoff",
      "E-commerce or product showcase pages where needed",
      "Clean speed, accessibility and analytics foundation",
    ],
    sampleTitle: "Mobile-first storefront & enquiry bar",
    sampleDescription: "Clear services, fast tap targets and direct enquiry routing.",
    faqs: [
      {
        question: "Can you improve our existing website instead of starting over?",
        answer:
          "Yes. If your current site has solid bones, we can rebuild key landing pages, fix mobile speed and wire up cleaner enquiry forms.",
      },
      {
        question: "Can enquiries open in WhatsApp with context pre-filled?",
        answer:
          "Yes. When you configure your business WhatsApp number, visitors can send a pre-filled service enquiry with one tap.",
      },
      {
        question: "Will we be able to update prices and text later?",
        answer:
          "Yes. We set up clean editable content blocks and hand over instructions so day-to-day updates stay simple.",
      },
    ],
  },
  {
    number: "04",
    slug: "seo",
    panelCode: "SEO",
    name: "SEO",
    shortName: "SEO",
    accent: "#F4F8FF",
    textOnAccent: "#081943",
    headline: "Get found nearby when people search.",
    summary: "Technical fixes, local search pages, Google Business Profile management and Maps visibility.",
    problem:
      "Customers nearby search for what you do every day, yet outdated hours, missing categories or slow unindexed pages send them elsewhere.",
    deliverables: [
      "Google Business Profile audit, categories and service updates",
      "Technical SEO cleanup, structured data and page speed fixes",
      "Local city and neighbourhood service landing pages",
      "Maps listing hygiene, photo cadence and UTM tracking",
    ],
    sampleTitle: "Local search & Maps preview",
    sampleDescription: "Accurate opening hours, service categories and direct call/book links.",
    faqs: [
      {
        question: "Can you help even if our Google Business Profile is messy or unverified?",
        answer:
          "Yes. We audit categories, hours, service areas and verification steps, and connect the listing cleanly to your website.",
      },
      {
        question: "Do you promise top-three Google rankings?",
        answer:
          "No. Search algorithms change constantly and honest SEO never guarantees a fixed rank. We focus on clean technical foundations and accurate local signals.",
      },
      {
        question: "Can we start with SEO on an existing site?",
        answer:
          "Yes. Technical SEO and Google Business Profile work can be scoped independently or paired with a website refresh.",
      },
    ],
  },
  {
    number: "05",
    slug: "digital-marketing",
    panelCode: "ADS",
    name: "Digital Marketing",
    shortName: "Marketing",
    accent: "#123FFF",
    textOnAccent: "#FFFFFF",
    headline: "Campaigns built around real enquiries, not vanity clicks.",
    summary: "Meta Ads, Google Ads, creative testing and straightforward campaign reporting connected to your lead queue.",
    problem:
      "Ad budgets get spent boosting generic posts or sending traffic to a slow homepage without knowing which campaign produced actual bookings.",
    deliverables: [
      "Google Search and Meta Ads campaign setup",
      "Dedicated landing pages matched to each ad set",
      "Creative variations and copy testing",
      "Plain-English reporting tied to enquiries received",
    ],
    sampleTitle: "Campaign & enquiry attribution card",
    sampleDescription: "See which ad angle brought the enquiry without drowning in spreadsheets.",
    faqs: [
      {
        question: "Is ad spend included in WORLDBUILDING fees?",
        answer:
          "No. Your ad budget goes directly to Google or Meta from your own ad account so you always keep full control and visibility.",
      },
      {
        question: "Do you guarantee a fixed number of leads or cost per lead?",
        answer:
          "No. Market demand and auction costs vary by city and season. We test creatives methodically and agree reporting metrics upfront.",
      },
      {
        question: "Can we pause or adjust campaigns by season?",
        answer:
          "Yes. Campaigns stay inside your account and can be scaled up or paused around peak months or team capacity.",
      },
    ],
  },
];

export const SALON_LAYERS: SalonLayer[] = [
  {
    id: "site",
    label: "Site",
    shortSummary: "IRIS Salon service menu & mobile website",
    toast: "Salon website active",
    accent: "#123FFF",
    serviceSlug: "website-development",
  },
  {
    id: "booking",
    label: "Booking",
    shortSummary: "Date & time slot selector stacked on the site",
    toast: "Online booking added",
    accent: "#FFDD50",
    serviceSlug: "app-development",
    dependsOn: "site",
  },
  {
    id: "team",
    label: "Team",
    shortSummary: "Stylist shift assignment & daily clock-in",
    toast: "Staff shift layer added",
    accent: "#BDABFF",
    serviceSlug: "software-development",
    dependsOn: "site",
  },
  {
    id: "seo",
    label: "SEO",
    shortSummary: "Local Maps & Google Business Profile card",
    toast: "Local search sample added",
    accent: "#D8FF41",
    serviceSlug: "seo",
  },
  {
    id: "ads",
    label: "Ads",
    shortSummary: "Targeted local offer campaign preview",
    toast: "Campaign preview added",
    accent: "#FF5539",
    serviceSlug: "digital-marketing",
    dependsOn: "site",
  },
];

export const CONCEPTS: ConceptItem[] = [
  {
    id: "iris",
    name: "IRIS",
    subtitle: "Salon appointment & chair schedule",
    category: "Concept · Appointment booking",
    accent: "#BDABFF",
    textOnAccent: "#081943",
    problem: "Walk-ins wait too long while open afternoon chairs go unnoticed on phone-only booking.",
    description: "A calm service page with instant slot picking, confirmation and stylist chair assignment.",
    services: ["website-development", "app-development", "software-development"],
    previewKind: "iris",
  },
  {
    id: "hours",
    name: "HOURS",
    subtitle: "Staff attendance & shift register",
    category: "Concept · Daily operations",
    accent: "#D8FF41",
    textOnAccent: "#081943",
    problem: "Owners find out late when a morning shift is uncovered or overtime drifts across branches.",
    description: "One-tap mobile clock-in, live shift roster and clean weekly attendance export.",
    services: ["software-development", "app-development"],
    previewKind: "hours",
  },
  {
    id: "field",
    name: "FIELD",
    subtitle: "Local discovery & Maps visibility",
    category: "Concept · Local search",
    accent: "#F4F8FF",
    textOnAccent: "#081943",
    problem: "Nearby buyers pick a competitor simply because their Maps hours, photos and service links are current.",
    description: "Clean Google Business Profile structure paired with fast neighbourhood service pages.",
    services: ["seo", "website-development"],
    previewKind: "field",
  },
  {
    id: "tilt",
    name: "TILT",
    subtitle: "Modern shop & quick catalogue",
    category: "Concept · Retail storefront",
    accent: "#FFDD50",
    textOnAccent: "#081943",
    problem: "Retailers send PDF catalogues on chat that break on phones and never track which item people ask about.",
    description: "A crisp mobile shopfront with instant category filters and direct WhatsApp order enquiries.",
    services: ["website-development", "digital-marketing"],
    previewKind: "tilt",
  },
  {
    id: "wave",
    name: "WAVE",
    subtitle: "Lead routing & follow-up workflow",
    category: "Concept · Enquiry CRM",
    accent: "#123FFF",
    textOnAccent: "#FFFFFF",
    problem: "Enquiries arrive from forms, calls and ads, then stall because nobody sees who owns the next callback.",
    description: "Every enquiry lands in one queue with owner assignment, status tags and callback reminders.",
    services: ["software-development", "digital-marketing"],
    previewKind: "wave",
  },
  {
    id: "zing",
    name: "ZING",
    subtitle: "Seasonal local ad campaign",
    category: "Concept · Paid acquisition",
    accent: "#FF5539",
    textOnAccent: "#FFFFFF",
    problem: "Generic boosted posts collect likes from outside the service area instead of real local enquiries.",
    description: "Tightly targeted Search and Meta creative tied directly to a single-goal booking page.",
    services: ["digital-marketing", "seo"],
    previewKind: "zing",
  },
  {
    id: "arc",
    name: "ARC",
    subtitle: "Client & staff mobile app",
    category: "Concept · Mobile app",
    accent: "#081943",
    textOnAccent: "#FFFFFF",
    problem: "Repeat customers forget follow-up dates and floor teams juggle paper job cards all day.",
    description: "A shared pocket app for repeat booking, visit history and quick team status updates.",
    services: ["app-development", "software-development"],
    previewKind: "arc",
  },
];

export const ENQUIRY_STEPS = [
  {
    step: "01",
    label: "Maps discovery",
    title: "Found on Google Maps",
    detail: "A neighbourhood customer searches 'haircut near me', checks IRIS Salon's verified hours and taps Book.",
    serviceTag: "SEO · Google Business Profile",
  },
  {
    step: "02",
    label: "Service page",
    title: "Opens a fast service menu",
    detail: "Instead of a cluttered PDF, they see clear services, duration and transparent options on their phone.",
    serviceTag: "Website Development",
  },
  {
    step: "03",
    label: "Slot choice",
    title: "Picks an open chair time",
    detail: "They choose 4:30 PM with Stylist Meera from real open slots without calling the front desk.",
    serviceTag: "App Development",
  },
  {
    step: "04",
    label: "Confirmation",
    title: "Receives instant confirmation",
    detail: "A tidy booking pass appears immediately with date, time, service and easy reschedule link.",
    serviceTag: "Enquiry Automation",
  },
  {
    step: "05",
    label: "Stylist & clock-in",
    title: "Lands on the team schedule",
    detail: "Meera sees the 4:30 PM appointment on her shift screen right next to her daily clock-in status.",
    serviceTag: "Software · Staff Attendance",
  },
];

export const WORK_STAGES = [
  {
    number: "01",
    stage: "Discovery",
    deliverable: "Written scope",
    description: "We review how customers currently find you, how enquiries arrive and how your staff manage daily work, then agree a clear scope and fee.",
  },
  {
    number: "02",
    stage: "Design",
    deliverable: "Clickable prototype",
    description: "You tap through real mobile and desktop screens before heavy engineering starts so priorities are settled early.",
  },
  {
    number: "03",
    stage: "Development",
    deliverable: "Tested product",
    description: "We build the site, app, CRM or campaign tracking cleanly and verify every booking, form and attendance flow.",
  },
  {
    number: "04",
    stage: "Launch",
    deliverable: "Full handover",
    description: "Your domain, accounts, listing access and walkthrough documentation stay in your hands from day one.",
  },
  {
    number: "05",
    stage: "Ongoing",
    deliverable: "Agreed reporting",
    description: "Optional monthly retainers cover SEO updates, ad testing, feature additions and straightforward reporting.",
  },
];

export const GENERAL_FAQS: ServiceFaq[] = [
  {
    question: "Can we start with an existing website?",
    answer:
      "Yes. If your current website already works for your business, we can audit its speed, improve enquiry flows, or connect booking and CRM tools without discarding everything.",
  },
  {
    question: "Can we hire WORLDBUILDING for just one service?",
    answer:
      "Yes. You can start with a single website, a local SEO cleanup, an ad campaign or an internal attendance tool, then add other pieces whenever your team is ready.",
  },
  {
    question: "Do you help set up or tidy up Google Business Profile?",
    answer:
      "Yes. We review categories, opening hours, service descriptions, photos and tracking links so your Maps presence matches your website.",
  },
  {
    question: "How does ad spend work?",
    answer:
      "Ad spend is paid directly by your business to Google or Meta from your own ad account. Our fee covers strategy, setup, creative testing and reporting.",
  },
  {
    question: "How does staff attendance work for small teams?",
    answer:
      "Staff clock in and out from their phone or a reception tablet, with shift rosters and leave notes kept in the same workspace as your bookings or enquiries.",
  },
  {
    question: "Who owns the code, domain and accounts?",
    answer:
      "Your business owns its domain, ad accounts, Google listing, customer database and custom code. We never lock clients into proprietary hosting traps.",
  },
  {
    question: "How are quotes prepared?",
    answer:
      "After a short discovery call based on your brief, we prepare a written breakdown of deliverables, milestones and fees. Scope and fees are always confirmed before work starts—we avoid fixed promises on rankings, lead volume, pricing, turnaround or app-store approval.",
  },
];

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getConceptById(id: string | null | undefined): ConceptItem | undefined {
  if (!id) return undefined;
  return CONCEPTS.find((c) => c.id === id.toLowerCase());
}
