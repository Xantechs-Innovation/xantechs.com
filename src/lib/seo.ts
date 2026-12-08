import { useEffect } from "react";

export const SITE_URL = "https://xantechs.com";
export const SITE_NAME = "XANTECHS";
/** 1200×630 share card rendered from the brand mark. */
export const SITE_OG_IMAGE = `${SITE_URL}/og-image.png`;
/** Square brand mark for schema.org `logo` and apple-touch-icon. */
export const SITE_LOGO = `${SITE_URL}/logo-512.png`;

type JsonLd = Record<string, unknown>;

export interface PageSEO {
  /** Shown in the browser tab and as the Google result headline. Keep under ~60 chars. */
  title: string;
  /** Google result snippet. Keep under ~155 chars. */
  description: string;
  /** Route path, used to build the canonical URL. */
  path: string;
  keywords: string[];
  jsonLd?: JsonLd | JsonLd[];
  noindex?: boolean;
}

const ensureMeta = (key: string, useProperty: boolean): Element => {
  const attr = useProperty ? "property" : "name";
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  return el;
};

const setMeta = (key: string, content: string, useProperty = false) => {
  ensureMeta(key, useProperty).setAttribute("content", content);
};

const setCanonical = (href: string) => {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
};

const setJsonLd = (data: PageSEO["jsonLd"]) => {
  document.getElementById("page-jsonld")?.remove();
  if (!data) return;
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.id = "page-jsonld";
  script.text = JSON.stringify(data);
  document.head.appendChild(script);
};

export const applySEO = (page: PageSEO) => {
  const url = page.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${page.path}`;

  document.title = page.title;
  setMeta("description", page.description);
  setMeta("robots", page.noindex ? "noindex, follow" : "index, follow");
  if (page.keywords.length) {
    setMeta("keywords", page.keywords.join(", "));
  } else {
    // Nothing worth ranking: leave no keyword tag behind.
    document.head.querySelector('meta[name="keywords"]')?.remove();
  }

  setMeta("og:title", page.title, true);
  setMeta("og:description", page.description, true);
  setMeta("og:url", url, true);
  setMeta("og:type", "website", true);
  setMeta("og:site_name", SITE_NAME, true);
  setMeta("og:image", SITE_OG_IMAGE, true);
  setMeta("og:image:width", "1200", true);
  setMeta("og:image:height", "630", true);
  setMeta("og:image:alt", "XANTECHS INNOVATION logo", true);
  setMeta("og:locale", "en_US", true);

  setMeta("twitter:card", "summary_large_image");
  setMeta("twitter:title", page.title);
  setMeta("twitter:description", page.description);
  setMeta("twitter:image", SITE_OG_IMAGE);
  setMeta("twitter:image:alt", "XANTECHS INNOVATION logo");

  if (page.noindex) {
    // A noindex page should not advertise a canonical of its own.
    document.head.querySelector('link[rel="canonical"]')?.remove();
  } else {
    setCanonical(url);
  }
  setJsonLd(page.jsonLd);
};

/** Applies per-page metadata on mount and whenever the page definition changes. */
export const useSEO = (page: PageSEO) => {
  useEffect(() => {
    applySEO(page);
  }, [page]);
};

const organization: JsonLd = {
  "@type": "Organization",
  name: "XANTECHS INNOVATION",
  url: `${SITE_URL}/`,
  logo: SITE_LOGO,
  image: SITE_OG_IMAGE,
  description:
    "Product studio building custom mobile, web and desktop software for companies, with four apps live on Google Play.",
  sameAs: [
    "https://play.google.com/store/apps/developer?id=Xantechs+Innovation",
  ],
};

const softwareApp = (name: string, applicationCategory: string, description: string, playUrl: string): JsonLd => ({
  "@type": "SoftwareApplication",
  name,
  applicationCategory,
  operatingSystem: "Android",
  description,
  url: playUrl,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
});

export const HOME_SEO: PageSEO = {
  title: "XANTECHS — Offline POS, QR Scanner & Android Apps",
  description:
    "XANTECHS INNOVATION builds custom mobile, web and desktop software for companies — plus four apps live on Google Play, from POS to football analytics.",
  path: "/",
  keywords: [
    "XANTECHS",
    "custom software",
    "product studio",
    "app development",
    "web development",
    "desktop software",
    "internal tools",
    "data products",
    "cross-platform",
    "Android",
    "offline",
    "Google Play",
  ],
  jsonLd: [
    organization,
    softwareApp(
      "POS Offline: Barcode & Stock",
      "BusinessApplication",
      "Offline POS system with barcode scanner, inventory tracking and stock alerts.",
      "https://play.google.com/store/apps/details?id=com.xantechs.pos_store",
    ),
    softwareApp(
      "XanScan",
      "UtilitiesApplication",
      "QR code, barcode and PDF scanner with offline OCR.",
      "https://play.google.com/store/apps/details?id=com.xantechs.qr_ocr",
    ),
    softwareApp(
      "LinkVault",
      "ProductivityApplication",
      "Save, organise and bulk import links into a private vault.",
      "https://play.google.com/store/apps/details?id=com.xantechs.linkvault.app",
    ),
    softwareApp(
      "AI Scorecast",
      "SportsApplication",
      "AI-powered football score predictions and live match analytics.",
      "https://play.google.com/store/apps/details?id=com.xantechs.predictions",
    ),
  ],
};

export const POS_SEO: PageSEO = {
  title: "POS Offline: Barcode & Stock — Point of Sale App",
  description:
    "Offline POS app for Android with barcode scanner, inventory tracking, low stock alerts, Khata credit sales and receipt printing. Works with no internet.",
  path: "/pos",
  keywords: [
    "POS offline",
    "point of sale app",
    "barcode scanner POS",
    "inventory management app",
    "small business POS system",
    "Khata credit ledger",
    "offline billing app",
    "Android POS app",
    "stock management app",
    "POS app that works without internet",
    "offline POS for small business",
  ],
  jsonLd: softwareApp(
    "POS Offline: Barcode & Stock",
    "BusinessApplication",
    "Offline POS system with barcode scanner, inventory management, stock alerts and receipt printing for small businesses.",
    "https://play.google.com/store/apps/details?id=com.xantechs.pos_store",
  ),
};

export const XANSCAN_SEO: PageSEO = {
  title: "XanScan — QR Code & Barcode Scanner with OCR",
  description:
    "Fast offline QR code and barcode scanner for Android. Scan codes instantly, extract text from images and PDFs with OCR — no internet required.",
  path: "/qr-ocr",
  keywords: [
    "QR code scanner",
    "barcode scanner app",
    "offline QR scanner",
    "PDF OCR scanner",
    "text scanner app",
    "OCR app Android",
    "scan QR code",
    "document scanner Android",
    "scan QR code without ads",
    "extract text from image offline",
  ],
  jsonLd: softwareApp(
    "XanScan",
    "UtilitiesApplication",
    "QR code, barcode and PDF scanner with offline OCR for Android.",
    "https://play.google.com/store/apps/details?id=com.xantechs.qr_ocr",
  ),
};

export const LINKVAULT_SEO: PageSEO = {
  title: "LinkVault — Save, Organise & Bulk Import Links",
  description:
    "Save any link as a visual card with automatic title and preview, organise it into collections, and bulk import hundreds of URLs from Google Sheets or Docs.",
  path: "/linkvault",
  keywords: [
    "link manager app",
    "save links app",
    "bookmark organizer",
    "bulk import links",
    "link vault",
    "read later app",
    "Android bookmark app",
    "save links from any app",
    "private bookmark vault",
  ],
  jsonLd: softwareApp(
    "LinkVault",
    "ProductivityApplication",
    "Private link vault that saves any link as a visual card and supports bulk importing from Google Sheets or Docs.",
    "https://play.google.com/store/apps/details?id=com.xantechs.linkvault.app",
  ),
};

export const SCORECAST_SEO: PageSEO = {
  title: "AI Scorecast — Football Predictions, Soccer Tips & Live Scores",
  description:
    "AI Scorecast (Football Predictions Scorecast on Google Play) gives daily AI football predictions, soccer tips, live scores, fixtures, xG and match statistics.",
  path: "/ai-scorecast",
  keywords: [
    "football predictions",
    "AI football predictions",
    "football predictions scorecast",
    "soccer tips app",
    "live football scores app",
    "score predictions app",
    "live football scores",
    "football analytics app",
    "match prediction app",
    "football prediction app",
    "correct score predictions",
    "football prediction model",
    "daily football predictions app",
  ],
  jsonLd: softwareApp(
    "AI Scorecast",
    "SportsApplication",
    "AI-powered football score predictions with live match analytics and team stats.",
    "https://play.google.com/store/apps/details?id=com.xantechs.predictions",
  ),
};

/**
 * Questions rendered on /mobile-app-developer-for-small-business. Kept here so
 * the visible FAQ and the FAQPage JSON-LD can never drift apart.
 */
export const SMALL_BUSINESS_FAQ: { q: string; a: string }[] = [
  {
    q: "What does it cost to hire mobile app developers for small business?",
    a: "It depends on how much the app has to do, so we quote a fixed price after a short scoping call instead of billing by the hour. A single-purpose tool — a scanner, a quote builder, a booking form — costs far less than an operations app with stock, staff roles, printing and offline sync. Before you hire mobile app developers, ask for the scope and the price in writing; if either is vague, walk away.",
  },
  {
    q: "How long does a small business app take to build?",
    a: "A focused app can be running on your own phone within a few weeks. An operations app with offline storage, several staff roles and integrations such as printers, payments or SMS usually takes one to three months. We give you a written timeline with the quote and demo a working build every week.",
  },
  {
    q: "Do you build for Android, iPhone or both?",
    a: "Android first, because that is what most small business teams actually carry and it is cheaper to support. When your customers need iPhone, the same codebase can be built for iOS, so you are not paying twice for the same app.",
  },
  {
    q: "Can the app work without internet?",
    a: "Yes. Our own POS, scanner and link apps run fully offline, and we build client apps the same way: data is saved on the device and synced when a connection returns. That matters anywhere signal is patchy, expensive or shared between too many people.",
  },
  {
    q: "Who owns the app, the source code and the Play Store listing?",
    a: "You do. The app is published under your Google Play developer account, or we hand over the listing and transfer everything at launch. The source code and design files are yours, with no lock-in and no monthly licence to keep using what you paid for.",
  },
  {
    q: "Do you only work with businesses near you?",
    a: "No. We work with small businesses anywhere, entirely remotely. Calls happen on WhatsApp or video, and you get a shared board so you can see progress without chasing anyone. As a small business app developer working remotely, we can usually start sooner and charge less than a local agency with the same skills.",
  },
];

const smallBusinessService: JsonLd = {
  "@type": "Service",
  name: "Mobile app development for small business",
  serviceType: "Mobile app development",
  provider: {
    "@type": "Organization",
    name: "XANTECHS INNOVATION",
    url: `${SITE_URL}/`,
  },
  areaServed: "Worldwide",
  description:
    "Custom Android-first mobile apps for small businesses: offline-ready operations, bookings, stock, field work and customer tools, built to a fixed scope and fixed price.",
  url: `${SITE_URL}/mobile-app-developer-for-small-business`,
};

export const SMALL_BUSINESS_SEO: PageSEO = {
  title: "Mobile App Developer for Small Business — XANTECHS",
  description:
    "Mobile app developer for small business: Android-first apps that work offline, fixed scope and fixed price, and you own the code. Four apps live on Google Play.",
  path: "/mobile-app-developer-for-small-business",
  keywords: [
    "mobile app developer for small business",
    "small business app development",
    "app developer for small business",
    "custom app for small business",
    "affordable mobile app developer",
    "Android app development for small business",
    "offline app for small business",
    "hire mobile app developer",
    "app developer for SMEs",
    "small business software",
    "mobile app cost for small business",
    "small business app developer",
  ],
  jsonLd: [
    smallBusinessService,
    {
      "@type": "FAQPage",
      mainEntity: SMALL_BUSINESS_FAQ.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

export const WEBSITE_FAQ: { q: string; a: string }[] = [
  {
    q: "What does a small business website cost?",
    a: "It depends on the shape of the site, so we quote a fixed price after a short scoping call rather than billing by the hour. A brochure site with five or six pages costs far less than an online store with stock, payments and delivery rules, and a customer portal with logins costs more again. You approve one number for one written scope before any work starts.",
  },
  {
    q: "How long does website development take?",
    a: "A brochure or landing site is usually live in one to three weeks. An online store or booking site with payments takes three to six weeks. A customer portal or dashboard takes longer. You see a working preview every week, so feedback lands while changes are still cheap.",
  },
  {
    q: "Can I update the website myself after launch?",
    a: "Yes. We build with a simple content editor or clean, documented files, then hand over a short walkthrough so your team can change text, prices and images without calling a developer. Nothing is locked behind a licence or a monthly fee to keep editing your own site.",
  },
  {
    q: "Who owns the domain, hosting and code?",
    a: "You do. The domain and hosting are registered in your name, or transferred to you at launch. The source code and design files are yours too, so any developer can pick the site up later without rebuilding it from scratch.",
  },
  {
    q: "Will the website rank on Google?",
    a: "We build the technical side properly: fast pages, clean markup, sensible metadata, a sitemap and mobile-first layouts. That gives you a fair chance in search, but no honest developer can promise a ranking. We will tell you what to write and where to aim rather than sell you a guaranteed position.",
  },
  {
    q: "Do you offer website redesign services?",
    a: "Yes. Our website redesign services start with an audit of what already works, keep the pages and content that earn traffic, and rebuild the rest. If the current host or platform is the problem, we migrate everything and keep the site online during the switch.",
  },
];

const websiteService: JsonLd = {
  "@type": "Service",
  name: "Website development for small business",
  serviceType: "Website development",
  provider: {
    "@type": "Organization",
    name: "XANTECHS INNOVATION",
    url: `${SITE_URL}/`,
  },
  areaServed: "Worldwide",
  description:
    "Custom website development for small businesses: fast mobile-first sites, online stores, booking pages and customer portals, built to a fixed scope and fixed price.",
  url: `${SITE_URL}/website-development`,
};

export const WEBSITE_SEO: PageSEO = {
  title: "Website Development for Small Business — XANTECHS",
  description:
    "Website development for small business: fast, mobile-first sites, online stores and booking pages built to a fixed price — and you own the code, domain and hosting.",
  path: "/website-development",
  keywords: [
    "website development",
    "website development company",
    "website development for small business",
    "small business website development",
    "custom website development",
    "business website development",
    "ecommerce website development",
    "website redesign services",
    "responsive website development",
    "web design for small business",
    "affordable website development",
    "website developer for small business",
  ],
  jsonLd: [
    websiteService,
    {
      "@type": "FAQPage",
      mainEntity: WEBSITE_FAQ.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

export const DESKTOP_FAQ: { q: string; a: string }[] = [
  {
    q: "Do you build cross-platform desktop apps for Windows and macOS?",
    a: "Windows first, because that is what most small business offices and tills actually run. When you need macOS or Linux, a cross-platform desktop app can be packaged from the same codebase, so you are not paying twice for a second version.",
  },
  {
    q: "Can a desktop app keep working without internet?",
    a: "Yes — that is usually the reason clients ask for one. The data lives in a local database on the machine, so selling, stock counts and printing carry on when the connection drops, and sync when it returns.",
  },
  {
    q: "Will it work with my printer, scanner or barcode gun?",
    a: "In most cases yes. We test against your actual hardware during the build — receipt printers, label printers, barcode scanners, cash drawers and scales — instead of assuming a generic driver will behave.",
  },
  {
    q: "How do updates reach the machines?",
    a: "You get a signed installer and either an automatic update check or a simple manual update, whichever suits the site. There is no app store involved and no per-machine licence to keep buying.",
  },
  {
    q: "Can the desktop app share data with a mobile app or website?",
    a: "Yes. We can put a small backend between them so the office install, the owner's phone and the website all read the same records, with sensible handling for days when the network is down.",
  },
  {
    q: "Who owns the software and the source code?",
    a: "You do. The app is built for your business, installed under your name, and handed over with the source code and design files. There is no lock-in and no ongoing licence to keep using software you paid for.",
  },
];

const desktopService: JsonLd = {
  "@type": "Service",
  name: "Desktop app development",
  serviceType: "Desktop application development",
  provider: {
    "@type": "Organization",
    name: "XANTECHS INNOVATION",
    url: `${SITE_URL}/`,
  },
  areaServed: "Worldwide",
  description:
    "Custom desktop application development for small businesses: Windows software for tills, stockrooms and offices that works offline, integrates with local hardware, and installs in minutes.",
  url: `${SITE_URL}/desktop-app-development`,
};

export const DESKTOP_SEO: PageSEO = {
  title: "Desktop App Development for Business — XANTECHS",
  description:
    "Desktop app development: Windows software for tills, stockrooms and offices that works offline, talks to your hardware, and installs in minutes.",
  path: "/desktop-app-development",
  keywords: [
    "desktop app development",
    "desktop application development",
    "custom desktop software",
    "Windows app development",
    "desktop software for small business",
    "offline desktop app",
    "desktop app developer",
    "business desktop application",
    "cross-platform desktop app",
    "POS desktop software",
    "desktop software development company",
    "desktop app cost",
  ],
  jsonLd: [
    desktopService,
    {
      "@type": "FAQPage",
      mainEntity: DESKTOP_FAQ.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

export const SERVICES_FAQ: { q: string; a: string }[] = [
  {
    q: "What does SaaS development cost?",
    a: "It depends on the shape of the product, so we quote one fixed price after a scoping call rather than billing by the hour. A focused SaaS MVP with a few core screens costs far less than a full platform with tenant admin, roles, billing and reporting. You approve one number for one written scope before any work starts, split into milestones.",
  },
  {
    q: "How long does it take to build a SaaS product?",
    a: "A first paid release usually takes six to ten weeks: enough to sign up customers and charge them. A fuller platform with tenant management, analytics and integrations takes longer. You get a working build every week, so feedback lands while changes are still cheap.",
  },
  {
    q: "Do you build multi-tenant SaaS or single-tenant?",
    a: "Both. Multi-tenant is the default for a product sold to many businesses, because one deployment is cheaper to run and upgrade. When a client needs a dedicated database per customer, or sells to one large organisation, we build single-tenant instead and document the trade-off.",
  },
  {
    q: "Can you add subscriptions and billing to an existing product?",
    a: "Yes. We add plans, trials, seats, proration, invoices and failed-payment handling, and connect them to a provider such as Stripe, Paystack or Flutterwave. Existing customers are migrated with their history intact, and the admin side shows what was charged and why.",
  },
  {
    q: "Who owns the SaaS product, the code and the accounts?",
    a: "You do. The code, design files and database schema are yours, and hosting, domain and payment accounts are registered in your name from day one. Any developer can pick the product up later without rebuilding it.",
  },
  {
    q: "Can you take over a SaaS product someone else built?",
    a: "Yes. We start with an audit of the code, infrastructure and billing, stabilise what is already live, document it, and only then plan the next features. You keep taking payments while the work happens.",
  },
];

const saasService: JsonLd = {
  "@type": "Service",
  name: "SaaS development services",
  serviceType: [
    "SaaS product development",
    "Multi-tenant platform development",
    "SaaS MVP development",
    "Subscription billing integration",
  ],
  provider: {
    "@type": "Organization",
    name: "XANTECHS INNOVATION",
    url: `${SITE_URL}/`,
  },
  areaServed: "Worldwide",
  description:
    "SaaS development services for small businesses and founders: multi-tenant platforms, subscription billing, customer portals and dashboards, built to a fixed scope and fixed price.",
  url: `${SITE_URL}/saas-development`,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "SaaS development services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "B2B SaaS platforms" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "SaaS MVP development" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Subscription billing and plans" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Dashboards and usage reporting" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Customer and admin portals" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "SaaS rescue and migration" },
      },
    ],
  },
};

export const SERVICES_SEO: PageSEO = {
  title: "SaaS Development Services — XANTECHS INNOVATION",
  description:
    "SaaS development services: multi-tenant platforms, subscription billing, MVPs and dashboards. Fixed scope, fixed price, code and accounts handed over.",
  path: "/saas-development",
  keywords: [
    "saas development",
    "saas development company",
    "saas application development",
    "custom saas development",
    "saas product development",
    "saas development services",
    "saas mvp development",
    "multi-tenant saas development",
    "subscription software development",
    "saas platform development",
    "build a saas product",
    "hire saas developers",
  ],
  jsonLd: [
    saasService,
    {
      "@type": "FAQPage",
      mainEntity: SERVICES_FAQ.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

export const NOT_FOUND_SEO: PageSEO = {
  title: "Page not found — XANTECHS",
  description: "The page you were looking for does not exist on XANTECHS.",
  path: "/404",
  keywords: [],
  noindex: true,
};
