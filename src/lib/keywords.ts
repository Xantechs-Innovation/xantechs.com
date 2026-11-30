/**
 * Per-route keyword targeting.
 *
 * Deliberately kept to ~10-13 terms per page: 1 primary, 3-5 secondary and
 * 5-8 long-tail. Stuffing more than that dilutes the page's focus instead of
 * widening its reach.
 *
 * Note: Google ignores <meta name="keywords">. These terms only earn rankings
 * when they also appear in the page <title>, H1 and body copy.
 */
export const PAGE_KEYWORDS: Record<string, readonly string[]> = {
  // Primary: XANTECHS (brand)
  "/": [
    "XANTECHS",
    "independent product studio",
    "offline Android apps",
    "small business apps",
    "mobile app studio",
    "Android apps that work without internet",
    "offline business apps for small shops",
    "product studio building offline apps",
  ],

  // Primary: offline POS system
  "/pos": [
    "XANTECHS POS",
    "offline POS system",
    "point of sale app",
    "Android POS",
    "inventory management app",
    "barcode scanner POS",
    "sales reporting app",
    "POS app that works without internet",
    "free offline POS for small business",
    "POS with stock management",
    "POS app for Android tablet",
  ],

  // Primary: QR code scanner app
  "/qr-ocr": [
    "XanScan",
    "QR code scanner app",
    "PDF scanner",
    "OCR text scanner",
    "document scanner Android",
    "scan to PDF",
    "scan QR code without ads",
    "extract text from image offline",
    "offline document scanner app",
    "barcode and QR scanner",
  ],

  // Primary: link organizer app
  "/linkvault": [
    "LinkVault",
    "link organizer app",
    "bookmark manager",
    "save links app",
    "read later app",
    "private bookmark vault",
    "save links from any app",
    "offline bookmark manager",
    "link collection app",
  ],

  // Primary: football prediction app
  "/ai-scorecast": [
    "AI Scorecast",
    "football prediction app",
    "football predictions",
    "match predictions",
    "soccer prediction app",
    "AI football predictions",
    "correct score predictions",
    "football prediction model",
    "daily football predictions app",
    "football match predictor with stats",
    "football analytics",
    "model transparency",
  ],
};

export const keywordsForPath = (pathname: string): readonly string[] =>
  PAGE_KEYWORDS[pathname] ?? PAGE_KEYWORDS["/"];
