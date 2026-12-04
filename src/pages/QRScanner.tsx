import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AppContext from "@/components/sections/AppContext";
import { XANSCAN_SEO, useSEO } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ArrowRight,
  Download,
  Star,
  ScanLine,
  Palette,
  FileText,
  FileImage,
  Shield,
  Zap,
  Wifi,
  History,
  Layers,
  QrCode,
  GraduationCap,
  Briefcase,
  Camera,
  Share2,
} from "lucide-react";
import { xanscan, sizedImg } from "@/lib/apps";

const PLAY_URL = xanscan.url || "https://play.google.com/store/apps/details?id=com.xantechs.qr_ocr";
const APP_ICON = sizedImg(xanscan.icon, 240);
const SCREENSHOTS = xanscan.screenshots.map((s) => sizedImg(s, 526, 296));

const storyboard = [
  { step: "01", icon: ScanLine, title: "Point and scan instantly", text: "Open XanScan, aim at any QR code or barcode, and get the result in a split second — even in low light, fully offline." },
  { step: "02", icon: Palette, title: "Design your own branded QR", text: "Create QR codes for URLs, WiFi, vCards, WhatsApp, SMS or Email. Customize colors, eye shapes and drop in your logo." },
  { step: "03", icon: FileText, title: "Turn images into editable text", text: "Use AI OCR to extract text from photos, documents, signs or YouTube thumbnails. Copy, share or save it instantly." },
  { step: "04", icon: FileImage, title: "Build pro PDFs in seconds", text: "Convert images to PDF, compress big files, split, merge or reorder pages — all the document tools in one place." },
  { step: "05", icon: History, title: "Find any scan again later", text: "Every scan, generated QR and OCR result is saved locally with smart search and one-tap re-share." },
  { step: "06", icon: Shield, title: "Keep your data on your phone", text: "Everything runs on-device. No tracking, no cloud upload — your scans and documents never leave you." },
];

const featureGroups = [
  {
    heading: "QR & Barcode Scanner",
    items: [
      { icon: ScanLine, title: "Instant Detection", text: "Auto-detect QR codes and barcodes from camera or gallery." },
      { icon: Camera, title: "Low-Light Ready", text: "Optimized scanning engine works in any environment." },
      { icon: Wifi, title: "WiFi & vCard", text: "Share WiFi access or contact cards customers can scan instantly." },
    ],
  },
  {
    heading: "Branded QR Generator",
    items: [
      { icon: Palette, title: "Custom Design", text: "Choose colors, eye shapes and embed your logo." },
      { icon: QrCode, title: "Multi-Format", text: "URLs, WhatsApp, SMS, Email, vCard, WiFi and more." },
      { icon: Share2, title: "One-Tap Share", text: "Export as PNG or share straight to any app." },
    ],
  },
  {
    heading: "AI-Powered OCR",
    items: [
      { icon: FileText, title: "Image to Text", text: "Extract editable text from any document or photo." },
      { icon: Layers, title: "Batch Processing", text: "Convert multiple images at once with a clean workflow." },
      { icon: Zap, title: "Fast & Accurate", text: "On-device AI delivers high-accuracy results in seconds." },
    ],
  },
  {
    heading: "Pro PDF Toolkit",
    items: [
      { icon: FileImage, title: "Image to PDF", text: "Turn photos into polished, ready-to-share PDFs." },
      { icon: Layers, title: "Merge & Split", text: "Combine, split, reorder and compress PDF files." },
      { icon: Shield, title: "Privacy First", text: "All conversions happen locally — nothing is uploaded." },
    ],
  },
];

const audiences = [
  { icon: Briefcase, title: "Professionals", text: "Share vCards, scan invoices, manage PDFs on the go." },
  { icon: GraduationCap, title: "Students", text: "Extract text from notes, books and slides instantly." },
  { icon: QrCode, title: "Small Businesses", text: "Branded QR menus, WiFi codes and product labels." },
  { icon: Camera, title: "Everyday Users", text: "Scan anything, save it, and share without ads in the way." },
];

const QRScanner = () => {
  useSEO(XANSCAN_SEO);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="relative min-h-[80vh] flex items-center gradient-hero overflow-hidden">
          <div className="absolute inset-0 opacity-40">
            <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          </div>

          <div className="container mx-auto px-4 pt-24 pb-16 relative z-10">
            <div className="max-w-3xl mx-auto text-center space-y-8 animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground text-sm font-medium">
                <Star className="w-4 h-4 fill-primary text-primary" />
                {xanscan.installs ? `${xanscan.installs} installs · Live on Google Play` : "Live on Google Play"}
              </div>

              <div className="flex justify-center">
                <img src={APP_ICON} alt="XanScan app icon" width={88} height={88} className="w-22 h-22 rounded-3xl shadow-glow" />
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-gradient">XanScan</span>
                <span className="text-foreground"> — QR code scanner, OCR &amp; PDF</span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                The all-in-one QR scanner, barcode reader, OCR text extractor and PDF toolkit.
                Fast, offline-first, and 100% private — every scan stays on your phone.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href={PLAY_URL} target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="gradient-primary w-full sm:w-auto group">
                    <Download className="mr-2 w-5 h-5" />
                    Get it on Google Play
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </a>
                <a href="#how-it-works">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">See How It Works</Button>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* The Challenge & Solution */}
        <section className="py-20 bg-background border-b border-border">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {/* Problem */}
              <div className="p-8 rounded-2xl bg-secondary/30 border border-border/50">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-red-500" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">The Problem</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  Most scanner apps are bloated with ads, require an internet connection to process text, or send sensitive document data to external cloud servers, which is a major privacy risk.
                </p>
              </div>

              {/* Solution */}
              <div className="p-8 rounded-2xl bg-primary/5 border border-primary/20 shadow-glow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <ScanLine className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">The Solution</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  An all-in-one, privacy-first scanner and PDF toolkit that performs OCR (Optical Character Recognition) entirely on-device. This guarantees that sensitive user documents and extracted text never leave the phone.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Play Store screenshots */}
        <section className="py-20 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
              <p className="text-primary font-semibold tracking-wide uppercase text-sm">App Preview</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">Straight from Google Play</h2>
              <p className="text-muted-foreground text-lg">Real screenshots of the live app — what you see is what you get.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
              {SCREENSHOTS.map((src, i) => (
                <div key={i} className="rounded-2xl overflow-hidden border border-border bg-card shadow-card hover:shadow-glow transition-shadow">
                  <img src={src} alt={`XanScan screenshot ${i + 1}`} loading="lazy" className="w-full h-auto block" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Storyboard */}
        <section id="how-it-works" className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <p className="text-primary font-semibold tracking-wide uppercase text-sm">How It Works</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">From Scan to Share in 6 Simple Steps</h2>
              <p className="text-muted-foreground text-lg">
                A quick story of how XanScan replaces four apps with one — without sending a single byte to the cloud.
              </p>
            </div>

            <div className="relative max-w-4xl mx-auto">
              <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" aria-hidden />

              <div className="space-y-10">
                {storyboard.map((s, i) => {
                  const Icon = s.icon;
                  const isLeft = i % 2 === 0;
                  return (
                    <div key={s.step} className={`relative flex flex-col md:flex-row ${isLeft ? "md:flex-row" : "md:flex-row-reverse"} gap-6 md:gap-12 items-start`}>
                      <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary ring-4 ring-background" />

                      <div className="md:w-1/2 pl-20 md:pl-0 md:px-8">
                        <Card className="border-border hover:border-primary/40 transition-colors">
                          <CardHeader className="pb-3">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
                                <Icon className="w-6 h-6 text-primary" />
                              </div>
                              <div>
                                <p className="text-xs text-primary font-mono">STEP {s.step}</p>
                                <CardTitle className="text-lg">{s.title}</CardTitle>
                              </div>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <CardDescription className="text-base text-muted-foreground">{s.text}</CardDescription>
                          </CardContent>
                        </Card>
                      </div>
                      <div className="hidden md:block md:w-1/2" />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Feature groups */}
        <section className="py-24 bg-secondary/40">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <p className="text-primary font-semibold tracking-wide uppercase text-sm">What's Inside</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">Four Powerful Tools in One App</h2>
              <p className="text-muted-foreground text-lg">Scan, generate, extract and convert — privacy-first.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {featureGroups.map((group) => (
                <Card key={group.heading} className="border-border">
                  <CardHeader>
                    <CardTitle className="text-xl text-foreground">{group.heading}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-5">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div key={item.title} className="flex gap-4">
                          <div className="w-10 h-10 shrink-0 rounded-lg bg-accent flex items-center justify-center">
                            <Icon className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground">{item.title}</h4>
                            <p className="text-sm text-muted-foreground">{item.text}</p>
                          </div>
                        </div>
                      );
                    })}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Who it's for */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
              <p className="text-primary font-semibold tracking-wide uppercase text-sm">Who It's For</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">Built for Everyone Who Scans</h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {audiences.map((a) => {
                const Icon = a.icon;
                return (
                  <Card key={a.title} className="text-center border-border hover:border-primary/40 transition-colors">
                    <CardContent className="pt-8 pb-6 space-y-3">
                      <div className="w-14 h-14 mx-auto rounded-2xl bg-accent flex items-center justify-center">
                        <Icon className="w-7 h-7 text-primary" />
                      </div>
                      <h3 className="font-semibold text-foreground">{a.title}</h3>
                      <p className="text-sm text-muted-foreground">{a.text}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-secondary/40">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-6 p-10 rounded-3xl border border-border bg-card shadow-card">
              <QrCode className="w-12 h-12 mx-auto text-primary" />
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">Download XanScan Today</h2>
              <p className="text-muted-foreground text-lg">
                The most powerful QR, barcode, OCR and PDF toolkit in your pocket — completely offline.
              </p>
              <a href={PLAY_URL} target="_blank" rel="noopener noreferrer" className="inline-block">
                <Button size="lg" className="gradient-primary group">
                  <Download className="mr-2 w-5 h-5" />
                  Get it on Google Play
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
          </div>
        </section>

        <AppContext seo={XANSCAN_SEO} context="A QR, barcode, OCR and PDF toolkit in one app - scan, extract text from images, sign and convert documents, with every file processed on the phone." />
      </main>
      <Footer />
    </div>
  );
};

export default QRScanner;
