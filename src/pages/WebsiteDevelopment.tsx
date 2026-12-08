import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  Clock,
  Gauge,
  Globe,
  HandCoins,
  KeyRound,
  LayoutDashboard,
  Rocket,
  ShoppingBag,
  Smartphone,
  WifiOff,
  Wrench,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Contact from "@/components/sections/Contact";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { WEBSITE_FAQ, WEBSITE_SEO, useSEO } from "@/lib/seo";
import { allApps, sizedImg, totalInstalls } from "@/lib/apps";

const installTotal = new Intl.NumberFormat("en-US").format(totalInstalls);

const buildTypes = [
  {
    icon: Building2,
    title: "Business sites",
    text: "A clear, credible website for a shop, clinic, workshop or service business — the pages customers actually look for, not a brochure nobody reads.",
  },
  {
    icon: Rocket,
    title: "Landing pages & campaigns",
    text: "One page built to do one thing: take an order, collect a booking or get a call. Fast to launch and easy to measure.",
  },
  {
    icon: ShoppingBag,
    title: "Online stores",
    text: "Ecommerce website development with a catalogue, cart, delivery or pickup, and payments that still work on a mid-range phone with a weak connection.",
  },
  {
    icon: CalendarCheck,
    title: "Bookings & appointments",
    text: "Let customers pick a slot, reschedule and get a reminder, with a calendar your staff can actually run.",
  },
  {
    icon: LayoutDashboard,
    title: "Customer portals",
    text: "Logins, order history, invoices and dashboards for customers who need more than a contact form.",
  },
  {
    icon: Wrench,
    title: "Redesigns & rescues",
    text: "A site that looks dated, loads slowly or broke after an update. We keep what earns traffic and rebuild the rest.",
  },
];

const principles = [
  {
    icon: Gauge,
    title: "Fast on cheap phones",
    text: "Pages are built light so they load on a mid-range Android over mobile data, not just on your laptop on office Wi-Fi.",
  },
  {
    icon: WifiOff,
    title: "Holds up on weak signal",
    text: "Images, fonts and scripts are served from a CDN and degrade gracefully when the connection drops mid-page.",
  },
  {
    icon: Smartphone,
    title: "Mobile-first, not mobile-later",
    text: "Most of your visitors will never see the desktop layout. Responsive website development starts on the smallest screen.",
  },
  {
    icon: HandCoins,
    title: "Fixed scope, fixed price",
    text: "You approve one number and one written scope before work starts. No hourly billing, no surprise invoices.",
  },
  {
    icon: KeyRound,
    title: "You own everything",
    text: "Domain, hosting, code and design files are yours. No lock-in and no licence to keep using your own website.",
  },
  {
    icon: Clock,
    title: "Weeks, not quarters",
    text: "A brochure site can be live in one to three weeks. You see a working preview every week, on a real phone.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "A 30-minute scoping call",
    text: "You describe what the site has to do and what the current one gets wrong. We tell you what to cut, what to keep and what it will realistically take.",
  },
  {
    number: "02",
    title: "A written plan and a fixed quote",
    text: "You get the pages, the scope, the price and the dates in writing. If the scope does not change, the price does not change.",
  },
  {
    number: "03",
    title: "Weekly previews",
    text: "Every week you get a link to a working build on your own phone. Feedback goes in immediately instead of arriving at the end.",
  },
  {
    number: "04",
    title: "Launch and handover",
    text: "We point the domain, check speed and forms, hand over the code and hosting, and show your team how to edit the site.",
  },
];

const siteShapes = [
  {
    label: "Brochure site",
    who: "Five to eight pages",
    text: "Home, services, about, contact and the pages that answer the questions customers keep asking.",
  },
  {
    label: "Store or booking site",
    who: "Sells or schedules",
    text: "Catalogue or calendar, payments, delivery rules and the admin screens that keep it current.",
  },
  {
    label: "Customer portal",
    who: "Logins and dashboards",
    text: "Accounts, order history, invoices and reporting for customers or staff who need more than a public page.",
  },
];

const priceDrivers = [
  "How many pages or products the site has to carry",
  "Whether checkout, payments or bookings are involved",
  "Logins, dashboards or customer accounts",
  "Copywriting, photography and content migration",
  "Whether the current site can be migrated or must be rebuilt",
  "Ongoing care, hosting and small changes after launch",
];

const WebsiteDevelopment = () => {
  useSEO(WEBSITE_SEO);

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
                <Globe className="h-4 w-4" />
                Websites · Sites, stores &amp; portals
              </div>

              <h1 className="mt-8 text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl lg:text-6xl">
                Website development for{" "}
                <span className="text-gradient">small business</span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
                XANTECHS INNOVATION is a website development company that builds
                custom website development for shops, clinics, workshops and young
                companies — fast, mobile-first and priced as one fixed amount you
                agreed before we started.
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
                    they do not want a template they can never change. They need one
                    team that understands the job, builds the smallest site that does
                    it properly, and is still reachable after launch.
                  </p>
                  <p>
                    XANTECHS INNOVATION is a product studio. We design, build and
                    publish our own apps on Google Play, and we take on client work
                    with the same team and the same process. That means small business
                    website development without account managers, hand-offs or a
                    quote that quietly changes halfway through.
                  </p>
                  <p>
                    As a website developer for small business, we would rather ship
                    one useful page than schedule three meetings about it. You talk to
                    the people writing the code, so decisions take one conversation
                    instead of a chain of emails.
                  </p>
                </div>
              </div>

              <Card className="border-border/60 bg-secondary/30">
                <CardContent className="space-y-4 p-8">
                  {[
                    "A fixed price agreed before any work starts",
                    "A working preview on your own phone every week",
                    "Mobile-first, with real speed and SEO basics",
                    "Domain, hosting, code and design files handed to you",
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
                Business website development usually falls into one of these shapes,
                and the quote follows the shape. If it can replace a notebook, a
                spreadsheet or a group chat, it belongs on the site.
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
                Built for real networks and real budgets
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Most small business websites fail for predictable reasons: they are
                heavy, they ignore the phone, and nobody is left to fix them. Web
                design for small business should survive that reality, so we design
                around it from the first line of code.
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
                Four steps, no mystery, and a working site on your phone before the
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
                What a small business website costs
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Affordable website development is usually the first question, and
                there is no honest single price for &quot;a website&quot;. Most
                projects fall into one of three shapes, and the quote follows the
                shape.
              </p>
            </div>

            <div className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-3">
              {siteShapes.map((shape) => (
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
                the same team that would build your site. Engineering you can check
                before you hire anyone.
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
                {WEBSITE_FAQ.map(({ q, a }) => (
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

export default WebsiteDevelopment;
