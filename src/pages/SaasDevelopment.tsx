import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Building2,
  CheckCircle2,
  ChevronDown,
  CreditCard,
  Globe,
  Layers,
  Monitor,
  Rocket,
  ShieldCheck,
  Smartphone,
  Users,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Contact from "@/components/sections/Contact";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SERVICES_FAQ, SERVICES_SEO, useSEO } from "@/lib/seo";
import { allApps, sizedImg, totalInstalls } from "@/lib/apps";

const installTotal = new Intl.NumberFormat("en-US").format(totalInstalls);

type Service = {
  icon: typeof Smartphone;
  title: string;
  text: string;
  href?: string;
  cta?: string;
};

const buildTypes = [
  {
    icon: Building2,
    title: "B2B SaaS platforms",
    text: "Multi-tenant SaaS development with accounts, roles, seats and per-tenant data isolation — a product you sell to many businesses from one deployment.",
  },
  {
    icon: Rocket,
    title: "SaaS MVP development",
    text: "One core workflow, real sign-ups and real payments in six to ten weeks, so you can charge a pilot customer before funding the rest.",
  },
  {
    icon: CreditCard,
    title: "Subscription billing",
    text: "Plans, trials, seats, proration, invoices and failed-payment handling, connected to Stripe, Paystack or Flutterwave.",
  },
  {
    icon: BarChart3,
    title: "Dashboards & usage reporting",
    text: "Usage metrics, account health and exports the customer can read without a spreadsheet — and you can read without a data team.",
  },
  {
    icon: Users,
    title: "Customer & admin portals",
    text: "Self-serve sign-up, onboarding, team invites, settings and an admin view for support, refunds and impersonation when something goes wrong.",
  },
  {
    icon: ShieldCheck,
    title: "Rescue & migration",
    text: "A product that broke, a platform that cannot be changed, or a single-tenant app ready to become SaaS. We audit, stabilise, then migrate.",
  },
];

const services: Service[] = [
  {
    icon: Smartphone,
    title: "Mobile clients",
    text: "Android-first apps for the customer on the move, offline-ready and tied to the same account and subscription as the web product.",
    href: "/mobile-app-developer-for-small-business",
    cta: "Explore service",
  },
  {
    icon: Globe,
    title: "Web platform",
    text: "The product itself: a fast, mobile-first web app with the marketing site, sign-up and billing that turn a visitor into a paying tenant.",
    href: "/website-development",
    cta: "Explore service",
  },
  {
    icon: Monitor,
    title: "Desktop clients",
    text: "Windows software for the counter or back office, syncing to the same backend when the connection allows and working offline when it does not.",
    href: "/desktop-app-development",
    cta: "Explore service",
  },
];

const engagements = [
  {
    title: "SaaS MVP build",
    text: "One written scope, one price, weekly builds and a launch you can charge for. Best for a first paid release.",
  },
  {
    title: "Ongoing product partner",
    text: "Monthly capacity for a product we already know. Fixes, billing changes and new features keep shipping without a new procurement cycle.",
  },
  {
    title: "Rescue, migration & scale",
    text: "Inherited a platform nobody can change, or one that cannot handle its own customers? We stabilise it, document it, then plan the next step.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Scoping call",
    text: "Who pays, what they pay for and which workflow has to work on day one. We tell you what to cut from the first release and what it will realistically take.",
  },
  {
    number: "02",
    title: "Written scope, fixed quote and data model",
    text: "Screens, tenants, roles, plans and the database shape in writing, with one price and one set of dates. If the scope does not change, the price does not change.",
  },
  {
    number: "03",
    title: "Weekly builds with real accounts",
    text: "Every week you get a working build and a test tenant, so you can try billing, invites and edge cases while changes are still cheap.",
  },
  {
    number: "04",
    title: "Launch, billing and handover",
    text: "We take payments live, move the domain and infrastructure into your accounts, hand over the code, and stay on for fixes after launch.",
  },
];

const benefits = [
  "A fixed price agreed before any work starts",
  "A working build and test tenant every week",
  "Multi-tenant from the first line of code, not bolted on later",
  "Billing, invoices and failed payments handled properly",
  "Code, data and cloud accounts handed to you",
  "Support after launch, not just a delivery date",
];

const SaasDevelopment = () => {
  useSEO(SERVICES_SEO);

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
                <Layers className="h-4 w-4" />
                SaaS · Subscription software
              </div>

              <h1 className="mt-8 text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl lg:text-6xl">
                SaaS development
                <span className="mt-1 block text-gradient">services</span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
                XANTECHS INNOVATION is a SaaS development company and software product
                studio. We do custom SaaS development — multi-tenant platforms,
                subscription billing, dashboards and the clients around them — as one
                fixed-scope, fixed-price build, and we run our own subscription apps on
                Google Play.
              </p>

              <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
                <a href="#contact">
                  <Button size="lg" className="gradient-primary w-full gap-2 sm:w-auto group">
                    Start a project
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </a>
                <a href="#capabilities">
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
                  One team, product and platform
                </h2>
                <div className="mt-5 space-y-4 text-muted-foreground">
                  <p>
                    Most SaaS products do not fail on the idea. They fail on the second
                    release: the billing that cannot be changed, the tenant model that
                    was skipped, the screens nobody wants to maintain. We build the
                    smallest version that still has those foundations in place.
                  </p>
                  <p>
                    XANTECHS INNOVATION ships its own apps on Google Play and takes on
                    client work with the same team. That means the people who design the
                    data model also answer the support email when a payment fails — so
                    the product is built to be operated, not just demoed.
                  </p>
                  <p>
                    If you want to hire SaaS developers who have run subscription
                    software in production rather than only shipped a prototype, this is
                    the team. You talk to the people writing the code, so a decision
                    takes one conversation instead of a chain of emails.
                  </p>
                </div>
              </div>

              <Card className="border-border/60 bg-secondary/30">
                <CardContent className="space-y-4 p-8">
                  {benefits.map((item) => (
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
        <section id="capabilities" className="border-b border-border bg-secondary/20 py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                What we build
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                SaaS application development usually starts with one of these shapes.
                Whether you are validating an idea with a SaaS MVP or replacing a legacy
                tool with a full platform, SaaS platform development follows the same
                route — and subscription software development is priced as one fixed
                amount, not an open-ended hourly meter.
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

        {/* Delivery surfaces */}
        <section id="delivery" className="border-b border-border bg-background py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                Three surfaces, one product
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Our SaaS product development work runs through three teams, each with
                its own page. Most products start with the web platform and add a client
                once customers ask for it.
              </p>
            </div>

            <div className="mx-auto mt-12 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map(({ icon: Icon, title, text, href, cta }) => (
                <Card
                  key={title}
                  className="h-full border-border/60 bg-secondary/20 transition-colors hover:border-primary/40"
                >
                  <CardContent className="flex h-full flex-col gap-3 p-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="text-base font-semibold text-foreground">{title}</h3>
                    <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                      {text}
                    </p>
                    {href ? (
                      <Link
                        to={href}
                        className="inline-flex items-center gap-1 pt-1 text-sm font-semibold text-primary"
                      >
                        {cta}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : (
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1 pt-1 text-sm font-semibold text-primary"
                      >
                        {cta}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="border-b border-border bg-secondary/20 py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                How a SaaS project runs
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Most clients come to us to build a SaaS product they can charge for, not
                a demo. Four steps, and a working build with a test tenant before the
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

        {/* Engagements */}
        <section id="engagements" className="border-b border-border bg-background py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                Three ways to work with us
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Most clients start with a fixed-scope first release and move to a monthly
                rhythm once the product is live. You can stop after any stage.
              </p>
            </div>

            <div className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-3">
              {engagements.map((item) => (
                <Card key={item.title} className="h-full border-border/60 bg-secondary/20">
                  <CardContent className="space-y-3 p-6">
                    <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Work */}
        <section id="apps" className="border-b border-border bg-secondary/20 py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                Work we can point to
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Not case-study PDFs — live apps on Google Play, built and maintained by
                the same team that would build your platform.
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
                Questions about SaaS builds
              </h2>

              <div className="mt-8 divide-y divide-border rounded-2xl border border-border/60 bg-secondary/20">
                {SERVICES_FAQ.map(({ q, a }) => (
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

        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default SaasDevelopment;
