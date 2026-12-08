import { Link } from "react-router-dom";
import {
  ArrowRight,
  Barcode,
  Boxes,
  CheckCircle2,
  ChevronDown,
  FileSpreadsheet,
  HandCoins,
  HardDrive,
  KeyRound,
  LayoutDashboard,
  Monitor,
  Printer,
  Receipt,
  RefreshCw,
  WifiOff,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Contact from "@/components/sections/Contact";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DESKTOP_FAQ, DESKTOP_SEO, useSEO } from "@/lib/seo";
import { allApps, sizedImg, totalInstalls } from "@/lib/apps";

const installTotal = new Intl.NumberFormat("en-US").format(totalInstalls);

const buildTypes = [
  {
    icon: Receipt,
    title: "Tills & counters",
    text: "POS desktop software for shops, supermarkets and wholesalers: sell, receive stock, count and print from one machine that does not stop when the network does.",
  },
  {
    icon: Boxes,
    title: "Inventory & receiving",
    text: "Barcode receiving, stock counts, transfers between branches and a clean audit trail you can actually reconcile.",
  },
  {
    icon: FileSpreadsheet,
    title: "Invoicing & billing",
    text: "Quotes, invoices, receipts and statements with your numbering, your tax rules and your printer.",
  },
  {
    icon: Barcode,
    title: "Labels & barcode printing",
    text: "Product labels, shelf tags and asset tags laid out once, then printed at the speed of the counter.",
  },
  {
    icon: HardDrive,
    title: "Data tools & imports",
    text: "Excel imports, exports, reconciliation and reports that replace the macro workbook nobody dares touch.",
  },
  {
    icon: LayoutDashboard,
    title: "Kiosks & back-office dashboards",
    text: "A locked-down screen for the shop floor, or a reporting view for the person who runs the numbers.",
  },
];

const principles = [
  {
    icon: WifiOff,
    title: "Runs offline by default",
    text: "The data lives in a local database on the machine, so selling, counting and printing carry on when the connection drops. Sync is optional, not a requirement.",
  },
  {
    icon: Monitor,
    title: "Installs in minutes",
    text: "One signed installer, no server room and no IT department. Double-click, sign in, work — on the PC already sitting on the desk.",
  },
  {
    icon: Printer,
    title: "Talks to your hardware",
    text: "Receipt printers, label printers, barcode scanners, cash drawers and scales. We test against your actual equipment, not a generic driver.",
  },
  {
    icon: HandCoins,
    title: "Fixed scope, fixed price",
    text: "You approve one number and one written scope before work starts. No hourly billing, no surprise invoices halfway through.",
  },
  {
    icon: KeyRound,
    title: "You own everything",
    text: "Source code, installer and design files are yours. No lock-in and no per-machine licence to keep using software you paid for.",
  },
  {
    icon: RefreshCw,
    title: "Built to be updated",
    text: "Automatic update checks or a simple manual update, whichever suits the site. Documented code so any developer can pick it up later.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "A 30-minute scoping call",
    text: "You describe the job the app has to do and the mess it has to replace. We tell you what to cut, what to keep and what it will realistically take.",
  },
  {
    number: "02",
    title: "A written plan and a fixed quote",
    text: "You get the screens, the scope, the price and the dates in writing. If the scope does not change, the price does not change.",
  },
  {
    number: "03",
    title: "Weekly builds on your PC",
    text: "Every week you get a build to install on the actual machine, with the actual printer attached. Feedback goes in immediately.",
  },
  {
    number: "04",
    title: "Install, handover and support",
    text: "We install it on the machines that need it, import your existing data, hand over the source, and stay on for fixes after launch.",
  },
];

const desktopShapes = [
  {
    label: "Single-machine tool",
    who: "One job, one PC",
    text: "A label printer, a stock counter or a quoting tool. Small scope, quick to ship, easy to justify.",
  },
  {
    label: "Operations desktop",
    who: "Runs the day-to-day",
    text: "Till, stock, invoicing and reporting on one or two machines, with a local database and simple backups.",
  },
  {
    label: "Multi-station system",
    who: "Several desks, one dataset",
    text: "Shared data between the office and the shop floor, with staff roles, syncing and a small backend.",
  },
];

const priceDrivers = [
  "How many screens and staff roles the app needs",
  "Which hardware it has to drive — printers, scanners, scales",
  "Whether it must work offline and sync when a connection returns",
  "Integrations — payments, SMS, accounting, Excel",
  "Migrating data from spreadsheets or old software",
  "Ongoing support and updates after launch",
];

const DesktopAppDevelopment = () => {
  useSEO(DESKTOP_SEO);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden gradient-hero pt-32 pb-16 md:pt-40 md:pb-20">
          <div className="absolute inset-0 opacity-40" aria-hidden="true">
            <div className="absolute top-20 right-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute bottom-10 left-10 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
          </div>

          <div className="container relative z-10 mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center animate-fade-in">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                <Monitor className="h-4 w-4" />
                Desktop apps · Windows first
              </div>

              <h1 className="mt-8 text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl lg:text-6xl">
                Desktop app development for{" "}
                <span className="text-gradient">small business</span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
                XANTECHS INNOVATION is a desktop software development company and
                product studio. We build custom desktop software for tills,
                stockrooms, workshops and back offices — applications that keep
                working when the internet does not, talk to the printers and scanners
                already on the desk, and install in minutes.
              </p>

              <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
                <a href="#contact">
                  <Button size="lg" className="gradient-primary w-full gap-2 sm:w-auto group">
                    Start a project
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </a>
                <a href="#build">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">
                    See what we build
                  </Button>
                </a>
              </div>

              <div className="mt-12 flex flex-col items-center gap-4">
                <div className="flex items-center gap-2">
                  {allApps.map((app) =>
                    app.icon ? (
                      <Link
                        key={app.key}
                        to={app.page}
                        title={`${app.shortName} — open project`}
                        className="rounded-2xl transition-transform duration-300 hover:-translate-y-1"
                      >
                        <img
                          src={sizedImg(app.icon, 96)}
                          alt={`${app.shortName} app icon`}
                          className="h-11 w-11 rounded-2xl shadow-soft ring-1 ring-black/5"
                        />
                      </Link>
                    ) : null,
                  )}
                </div>
                <p className="text-xs font-medium text-muted-foreground">
                  {installTotal}+ installs across {allApps.length} apps we built and run
                  ourselves
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Who we are */}
        <section id="about" className="border-b border-border bg-background py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto grid max-w-5xl items-start gap-12 md:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Who you&apos;re hiring
                </p>
                <h2 className="mt-3 text-3xl font-bold text-foreground md:text-4xl">
                  One studio, start to finish
                </h2>
                <div className="mt-5 space-y-4 text-muted-foreground">
                  <p>
                    Most small businesses do not need a hundred-person agency, and
                    they do not want software they can never change. They need one
                    team that understands the job, builds the smallest tool that does
                    it properly, and is still reachable after install day.
                  </p>
                  <p>
                    XANTECHS INNOVATION is a product studio. We design, build and
                    publish our own apps on Google Play, and we take on client work
                    with the same team and the same process. That means desktop
                    software for small business without account managers, hand-offs or
                    a quote that quietly changes halfway through.
                  </p>
                  <p>
                    Windows app development is where most projects start, because
                    that is what the office and the counter already run. As a desktop
                    app developer, we would rather ship one tool that gets used every
                    day than a platform nobody opens.
                  </p>
                </div>
              </div>

              <Card className="border-border/60 bg-secondary/30">
                <CardContent className="space-y-4 p-8">
                  {[
                    "A fixed price agreed before any work starts",
                    "A build you can install on your own PC every week",
                    "Offline by default, with sync only where it helps",
                    "Tested with your printers, scanners and scales",
                    "Source code and the installer handed to you",
                    "Support after launch, not just a delivery date",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                      <span className="text-sm leading-relaxed text-foreground">{item}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* What we build */}
        <section id="build" className="border-b border-border bg-secondary/20 py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                What we build for small businesses
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Desktop application development for a small business usually falls
                into one of these shapes. If it can replace a notebook, a spreadsheet
                or a group chat, it is worth an app.
              </p>
            </div>

            <div className="mx-auto mt-12 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {buildTypes.map(({ icon: Icon, title, text }) => (
                <Card
                  key={title}
                  className="h-full border-border/60 bg-background transition-colors hover:border-primary/40"
                >
                  <CardContent className="space-y-3 p-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">{title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How we build */}
        <section id="how-we-build" className="border-b border-border bg-background py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                Built for the office, not the demo
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                An offline desktop app is not a luxury — it is the difference between
                a sale and a lost customer when the connection drops. Cheap software
                fails for predictable reasons: no signal, no hardware support, and
                nobody left to fix it. We design around that from the first line of
                code.
              </p>
            </div>

            <div className="mx-auto mt-12 grid max-w-5xl gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {principles.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-secondary">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="border-b border-border bg-secondary/20 py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                How a project runs
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Four steps, no mystery, and a working app on your office PC before the
                first invoice is due.
              </p>
            </div>

            <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
              {processSteps.map((step) => (
                <Card key={step.number} className="border-border/60 bg-background">
                  <CardContent className="p-6">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-2xl font-bold text-primary/40">
                        {step.number}
                      </span>
                      <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {step.text}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Cost */}
        <section id="cost" className="border-b border-border bg-background py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                What a desktop app costs
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Desktop app cost is usually the first question, and there is no honest
                single price for &quot;software&quot;. A business desktop application
                usually falls into one of three shapes, and the quote follows the
                shape.
              </p>
            </div>

            <div className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-3">
              {desktopShapes.map((shape) => (
                <Card key={shape.label} className="h-full border-border/60 bg-secondary/30">
                  <CardContent className="space-y-3 p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                      {shape.who}
                    </p>
                    <h3 className="text-lg font-semibold text-foreground">{shape.label}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{shape.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-border/60 bg-secondary/30 p-6 md:p-8">
              <h3 className="font-semibold text-foreground">What moves the price</h3>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {priceDrivers.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                After the scoping call you get one fixed number for a defined scope,
                split into milestones. If you later want more, it is a new decision
                with its own price — never a silent extra on the invoice.
              </p>
            </div>
          </div>
        </section>

        {/* Proof */}
        <section id="apps" className="border-b border-border bg-secondary/20 py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                Engineering you can check
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Our own apps are live on Google Play and maintained by the same team
                that would build your desktop software. The platform changes; the
                discipline does not.
              </p>
            </div>

            <div className="mx-auto mt-12 grid max-w-5xl gap-5 sm:grid-cols-2">
              {allApps.map((app) => (
                <Link key={app.key} to={app.page} className="block">
                  <Card className="h-full border-border/60 bg-background transition-colors hover:border-primary/40">
                    <CardContent className="flex items-start gap-4 p-6">
                      {app.icon && (
                        <img
                          src={sizedImg(app.icon, 96)}
                          alt={`${app.shortName} app icon`}
                          className="h-12 w-12 flex-shrink-0 rounded-2xl shadow-soft ring-1 ring-black/5"
                        />
                      )}
                      <div className="min-w-0">
                        <h3 className="font-semibold text-foreground">{app.shortName}</h3>
                        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                          {app.tagline}
                        </p>
                        <p className="mt-2 text-xs font-medium text-primary">
                          {app.installs ? `${app.installs} installs` : "Live on Google Play"}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-b border-border bg-background py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl">
              <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                Questions small businesses ask
              </h2>

              <div className="mt-8 divide-y divide-border rounded-2xl border border-border/60 bg-secondary/20">
                {DESKTOP_FAQ.map(({ q, a }) => (
                  <details key={q} className="group p-5 md:p-6">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-foreground">
                      <span>{q}</span>
                      <ChevronDown className="mt-0.5 h-5 w-5 flex-shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default DesktopAppDevelopment;
