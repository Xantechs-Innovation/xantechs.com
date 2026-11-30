import { useEffect } from "react";

export const SITE_URL = "https://xantechs.com";
export const SITE_NAME = "XANTECHS";
export const SITE_OG_IMAGE = `${SITE_URL}/xantechs_logo.png`;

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
  setMeta("keywords", page.keywords.join(", "));

  setMeta("og:title", page.title, true);
  setMeta("og:description", page.description, true);
  setMeta("og:url", url, true);
  setMeta("og:type", "website", true);
  setMeta("og:site_name", SITE_NAME, true);
  setMeta("og:image", SITE_OG_IMAGE, true);
  setMeta("og:locale", "en_US", true);

  setMeta("twitter:card", "summary_large_image");
  setMeta("twitter:title", page.title);
  setMeta("twitter:description", page.description);
  setMeta("twitter:image", SITE_OG_IMAGE);

  setCanonical(url);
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
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: SITE_OG_IMAGE,
  description:
    "Independent product studio building offline Android tools and football analytics apps.",
  sameAs: ["https://play.google.com/store/apps/developer?id=XANTECHS"],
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
    "Independent app studio building offline Android tools: XANTECHS POS for inventory and billing, XanScan QR and barcode scanner, LinkVault and AI Scorecast.",
  path: "/",
  keywords: [
    "XANTECHS",
    "offline Android apps",
    "POS system",
    "QR code scanner app",
    "inventory management app",
    "link manager",
    "football predictions app",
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
  ],
  jsonLd: softwareApp(
    "LinkVault",
    "ProductivityApplication",
    "Private link vault that saves any link as a visual card and supports bulk importing from Google Sheets or Docs.",
    "https://play.google.com/store/apps/details?id=com.xantechs.linkvault.app",
  ),
};

export const SCORECAST_SEO: PageSEO = {
  title: "AI Scorecast — Football Predictions & Match Stats",
  description:
    "AI-powered football score predictions with live match analytics, team statistics, confidence scores and result tracking for every fixture.",
  path: "/ai-scorecast",
  keywords: [
    "football predictions",
    "AI football predictions",
    "score predictions app",
    "live football scores",
    "football analytics app",
    "match prediction app",
  ],
  jsonLd: softwareApp(
    "AI Scorecast",
    "SportsApplication",
    "AI-powered football score predictions with live match analytics and team stats.",
    "https://play.google.com/store/apps/details?id=com.xantechs.predictions",
  ),
};

export const NOT_FOUND_SEO: PageSEO = {
  title: "Page not found — XANTECHS",
  description: "The page you were looking for does not exist on XANTECHS.",
  path: "/404",
  keywords: ["XANTECHS"],
  noindex: true,
};
