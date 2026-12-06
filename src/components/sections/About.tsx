import { ChevronRight, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import CircuitBackground from "@/components/ui/CircuitBackground";
import { LogoMark } from "@/components/ui/Logo";
import { allApps, sizedImg } from "@/lib/apps";
import { experience, socials } from "@/data/profile";

const focus = [
  "Shipping products end to end — our own apps and client builds",
  "Building robust applications for web, desktop, and mobile platforms",
  "Private offline tools and transparent, data-led football analytics",
  "Integrating databases (SQLite, SQL Server, MySQL) and cloud backup",
];

const skills = [
  { category: "Mobile Development", items: "Flutter & Dart (High-performance, cross-platform app development)" },
  { category: "Web Development", items: "React, TypeScript, Vite, Tailwind CSS, and 3D UI integration" },
  { category: "Backend & Data", items: "Local-first architecture (SQLite, Room), alongside SQL Server and MySQL" },
  { category: "Specialized Integrations", items: "On-device AI (ML Kit, TensorFlow Lite), hardware integrations (CameraX, Barcode Scanning)" },
];

const About = () => {
  return (
    <section id="about" className="relative py-20 md:py-28 bg-background overflow-hidden">
      <CircuitBackground variant="light" className="opacity-30" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Heading */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight">
            About XANTECHS <span className="text-gradient">INNOVATION</span>
          </h2>
          <div className="w-16 h-1 rounded-full gradient-primary mx-auto" />
        </div>

        <div className="grid md:grid-cols-12 gap-10 md:gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
          {/* Left — portrait */}
          <div className="md:col-span-5 flex justify-center">
            <div className="relative w-full max-w-xs mx-auto">
              <div className="absolute -inset-1.5 rounded-[2rem] bg-gradient-to-br from-primary via-primary/50 to-primary/20 opacity-70 blur-md" />
              <div className="relative rounded-[1.75rem] overflow-hidden border-2 border-primary/40 shadow-glow aspect-[4/5] bg-gradient-to-br from-card via-accent/40 to-card flex items-center justify-center">
                <div className="absolute inset-0 circuit-dots opacity-40" />
                <LogoMark
                  size={148}
                  variant="gradient"
                  className="relative rounded-[24%] shadow-glow animate-float"
                />
              </div>
            </div>
          </div>

          {/* Right — content */}
          <div className="md:col-span-7 space-y-8">
            <p className="text-2xl md:text-3xl font-semibold text-muted-foreground leading-snug">
              A product studio building<span className="text-foreground"> web, mobile and desktop software</span>.
            </p>

            {/* Mission callout — states plainly that the studio takes outside work. */}
            <blockquote className="relative bg-secondary/40 border-l-4 border-primary rounded-r-xl px-6 py-5">
              <p className="text-base md:text-lg text-muted-foreground">
                We take on client work too — Android apps, web platforms, internal tools
                and data products, taken from first sketch to store listing.
              </p>
            </blockquote>

            {/* Bio */}
            <p className="text-muted-foreground text-lg leading-relaxed">
              XANTECHS INNOVATION is a product studio. We design, engineer and ship
              software end to end: the interface, the data layer, the deployment and the
              store listing. The {allApps.length} apps below were built and published under our own
              name — the same team and the same process we bring to a client project.
            </p>

            {/* Client CTA */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 text-base font-semibold text-primary hover:underline"
              >
                Have a project in mind? Start a conversation
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            {/* Where to find us */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    <Icon className="h-4 w-4" />
                    {social.label}
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Our work — the apps, kept inside About so the story and the proof sit together. */}
        <div id="apps" className="mt-20 max-w-6xl mx-auto scroll-mt-28">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-primary font-semibold tracking-widest uppercase text-xs">
                Selected work
              </p>
              <h3 className="mt-2 text-2xl md:text-3xl font-bold text-foreground tracking-tight">
                Built and published by XANTECHS INNOVATION
              </h3>
            </div>
            <p className="text-sm text-muted-foreground">Four products · All live on Google Play</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {allApps.map((app) => (
              <Link
                key={app.key}
                to={app.page}
                className="group relative rounded-2xl border border-border bg-card p-5 shadow-card hover:border-primary/40 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-3">
                  {app.icon ? (
                    <img
                      src={sizedImg(app.icon, 96)}
                      alt={`${app.title} icon`}
                      loading="lazy"
                      className="w-12 h-12 rounded-xl shadow-glow flex-shrink-0 object-cover"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-xl gradient-primary shadow-glow flex-shrink-0" />
                  )}
                  <div className="min-w-0">
                    <h4 className="text-base font-bold text-foreground truncate">
                      {app.shortName}
                    </h4>
                    <p className="text-xs uppercase tracking-wider text-primary font-semibold">
                      {app.installs ? `${app.installs} installs · Live` : "Live"}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-1 line-clamp-1">{app.title}</p>
                <p className="text-sm text-muted-foreground/80 mb-4 line-clamp-2">{app.tagline}</p>
                <span className="text-sm font-medium text-primary inline-flex items-center">
                  View project
                  <ArrowRight className="ml-1 w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Experience — full width, so a short history still reads as intentional. */}
        <div className="mt-16 max-w-6xl mx-auto">
          <h3 className="text-lg font-bold text-foreground mb-6">Experience</h3>
          <ol className="relative ml-1.5 border-l border-border space-y-8">
            {experience.map((job) => (
              <li key={`${job.period}-${job.company}`} className="relative pl-6">
                <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-background" />
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h4 className="text-base font-bold text-foreground">{job.role}</h4>
                  <span className="text-sm font-medium text-primary">{job.company}</span>
                  <span className="ml-auto text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    {job.period}
                  </span>
                </div>
                <p className="mt-1 max-w-3xl text-sm text-muted-foreground leading-relaxed">
                  {job.summary}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* How we work today */}
        <div className="mt-16 max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-14">
          <div>
            <h3 className="text-lg font-bold text-foreground mb-4">Current Focus</h3>
            <ul className="space-y-3">
              {focus.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <ChevronRight className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-foreground mb-4">
              Core Technologies &amp; Skills
            </h3>
            <ul className="space-y-3">
              {skills.map((skill) => (
                <li key={skill.category} className="flex items-start gap-3">
                  <ChevronRight className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground leading-relaxed">
                    <strong className="text-foreground font-semibold">{skill.category}:</strong>{" "}
                    {skill.items}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
