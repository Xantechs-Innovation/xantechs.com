import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Clock,
  FileSpreadsheet,
  HandCoins,
  KeyRound,
  Receipt,
  ShieldCheck,
  Smartphone,
  Truck,
  Users,
  WifiOff,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Contact from "@/components/sections/Contact";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SMALL_BUSINESS_FAQ, SMALL_BUSINESS_SEO, useSEO } from "@/lib/seo";
import { allApps, sizedImg, totalInstalls } from "@/lib/apps";

const installTotal = new Intl.NumberFormat("en-US").format(totalInstalls);

const buildTypes = [
  {
    icon: Receipt,
    title: "Point of sale & stock",
    text: "Sell, take payment, print receipts and see what is running low — even when the internet is down.",
    href: "/pos",
  },
  {
    icon: CalendarCheck,
    title: "Bookings & appointments",
    text: "Let customers book, reschedule and get reminders, with a calendar your staff can actually run.",
  },
  {
    icon: Truck,
    title: "Orders & delivery",
    text: "Take orders from WhatsApp, phone or a web form and move them through one simple pipeline.",
  },
  {
    icon: Users,
    title: "Customer records & loyalty",
    text: "A private customer book with visit history, balances and a loyalty scheme that lives on the phone.",
  },
  {
    icon: ClipboardCheck,
    title: "Field work & inspections",
    text: "Photos, checklists, signatures and location stamps, saved on the device and synced when signal returns.",
  },
  {
    icon: FileSpreadsheet,
    title: "Tools that replace spreadsheets",
    text: "Stock counts, staff rotas, job cards and records — one app instead of five fragile sheets.",
  },
];

const principles = [
  {
    icon: WifiOff,
    title: "Works without signal",
    text: "Data is stored on the device first. Nothing stops because the network did — it syncs when it comes back.",
  },
  {
    icon: Smartphone,
    title: "Runs on the phones you already own",
    text: "Built for the mid-range Android handsets your team carries, not a flagship that costs a month of profit.",
  },
  {
    icon: HandCoins,
    title: "Fixed scope, fixed price",
    text: "You approve one number and one written scope before work starts. No hourly billing, no surprise invoices.",
  },
  {
    icon: KeyRound,
    title: "You own everything",
    text: "Source code, design files and the Play Store listing are yours. No lock-in, no licence to keep using your own app.",
  },
  {
    icon: ShieldCheck,
    title: "Built to be maintained",
    text: "Plain, documented code with no exotic dependencies, so any developer can pick it up later — including ours.",
  },
  {
    icon: Clock,
    title: "Weeks, not quarters",
    text: "A focused app is in your hands in weeks. You see it running on a real phone every single week.",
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
    title: "Weekly builds you can run",
    text: "Every week you get a build to install on your own phone. Feedback goes in immediately instead of arriving at the end as a list of surprises.",
  },
  {
    number: "04",
    title: "Launch, handover and support",
    text: "We publish the app, hand over the code and the store listing, show your team how to use it, and stay on for fixes after launch.",
  },
];

const appShapes = [
  {
    label: "Single-purpose tool",
    who: "One job, done properly",
    text: "A scanner, a quote builder, a simple booking form or a stock counter. Small scope, quick to ship, easy to justify.",
  },
  {
    label: "Operations app",
    who: "Runs the business day to day",
    text: "POS, inventory, bookings or job cards with offline storage, staff roles, printing and reports.",
  },
  {
    label: "Customer-facing app",
    who: "Your customers use it directly",
    text: "Accounts, ordering, loyalty and push notifications, with a web admin so your team can manage what is live.",
  },
];

const priceDrivers = [
  "How many screens and user roles the app needs",
  "Whether it has to keep working offline and sync later",
  "Integrations — payments, SMS, accounting, printers, scanners",
  "Hardware support such as receipt printers or barcode guns",
  "How much design work the customer-facing side needs",
  "Whether you want ongoing support after launch",
];

const SmallBusinessAppDevelopment = () => {
  useSEO(SMALL_BUSINESS_SEO);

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
                <Smartphone className="h-4 w-4" />
                Small business · Android, iOS &amp; web
              </div>

              <h1 className="mt-8 text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl lg:text-6xl">
                Mobile app developer for{" "}
                <span className="text-gradient">small business</span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
                XANTECHS INNOVATION builds apps for shops, clinics, salons,
                workshops and young companies, wherever they are. A custom app for
                small business should run on the phones your team already carries,
                keep working when the signal drops, and cost a fixed amount you agreed
                before we started.
              </p>

              <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
                <a href="#contact">
                  <Button size="lg" className="gradient-primary w-full gap-2 sm:w-auto group">
                    Start a project
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </a>
                <a href="#apps">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">
                    See what we&apos;ve shipped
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
                    they do not want a template they can never change. They need one
                    team that understands the job, builds the smallest thing that
                    does it properly, and is still reachable after launch.
                  </p>
                  <p>
                    XANTECHS INNOVATION is a product studio. We design, build and
                    publish our own apps on Google Play, and we take on client work
                    with the same team and the same process. That means small
                    business software without account managers, hand-offs or a quote
                    that quietly changes halfway through.
                  </p>
                  <p>
                    Think of us as a small business app developer that would rather
                    ship one useful thing than schedule three meetings about it —
                    an app developer for SMEs with no account managers in between.
                    You talk to the people writing the code, so decisions take one
                    conversation instead of a chain of emails.
                  </p>
                </div>
              </div>

              <Card className="border-border/60 bg-secondary/30">
                <CardContent className="space-y-4 p-8">
                  {[
                    "A fixed price agreed before any work starts",
                    "A build you can install on your own phone every week",
                    "Android first, iPhone when your customers need it",
                    "Source code and the Play Store listing handed to you",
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
                Small business app development is most of what we do, and Android
                app development for small business is where nearly every project
                starts — iPhone and web follow when the job needs them. If it can
                replace a notebook, a spreadsheet or a group chat, it is worth an app.
              </p>
            </div>

            <div className="mx-auto mt-12 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {buildTypes.map(({ icon: Icon, title, text, href }) => {
                const body = (
                  <Card className="h-full border-border/60 bg-background transition-colors hover:border-primary/40">
                    <CardContent className="space-y-3 p-6">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
                      {href && (
                        <span className="inline-flex items-center gap-1 pt-1 text-sm font-semibold text-primary">
                          See it live
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      )}
                    </CardContent>
                  </Card>
                );

                return href ? (
                  <Link key={title} to={href} className="block">
                    {body}
                  </Link>
                ) : (
                  <div key={title}>{body}</div>
                );
              })}
            </div>
          </div>
        </section>

        {/* How we build */}
        <section id="how-we-build" className="border-b border-border bg-background py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                Built the way small businesses actually work
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                An offline app for small business is not a luxury — it is the
                difference between a sale and a lost customer when the network drops.
                Cheap apps fail for predictable reasons: no signal, no budget for
                changes, and nobody left to fix them. We design around that from the
                first line of code.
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
                Four steps, no mystery, and a working app on your phone before the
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
                What a small business app costs
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Mobile app cost for small business is usually the first question, and
                there is no honest single price for &quot;an app&quot;. Most people
                searching for an affordable mobile app developer are really looking
                for a fixed price and no surprises — so that is what we quote.
              </p>
            </div>

            <div className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-3">
              {appShapes.map((shape) => (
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
                Our own apps are the portfolio
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                These are live on Google Play, used by real people, and maintained by
                the same team that would build yours. Open any of them and judge the
                work directly.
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
                {SMALL_BUSINESS_FAQ.map(({ q, a }) => (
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

export default SmallBusinessAppDevelopment;
