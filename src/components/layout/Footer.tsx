import { useLocation, Link } from "react-router-dom";
import { ArrowUp, ArrowUpRight, ExternalLink, Mail, MapPin } from "lucide-react";
import { allApps, sizedImg } from "@/lib/apps";
import { LogoMark } from "@/components/ui/Logo";
import { socials } from "@/data/profile";

const studioLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "/saas-development" },
  { label: "What we build", href: "#build" },
  { label: "Process", href: "#process" },
  { label: "Craft", href: "#craft" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

const Footer = () => {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  /** Section anchors only exist on the homepage; elsewhere send people back to it. */
  const sectionHref = (target: string) =>
    target.startsWith("/") ? target : isHome ? target : `/${target}`;

  return (
    <footer
      className="relative overflow-hidden border-t border-white/10"
      style={{ background: "var(--gradient-tech)" }}
    >
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(hsl(217 91% 60%) 1px, transparent 1px),
            linear-gradient(90deg, hsl(217 91% 60%) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Closing call to action */}
        <div className="flex flex-col gap-8 border-b border-white/10 py-14 md:flex-row md:items-end md:justify-between md:py-16">
          <div className="max-w-xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Work with us
            </p>
            <h2 className="text-3xl font-bold leading-tight text-white md:text-4xl">
              Have a product in mind?{" "}
              <span className="text-gradient">Let&apos;s build it.</span>
            </h2>
            <p className="max-w-md text-white/55">
              Mobile, web and desktop software — designed, engineered and shipped by
              one studio.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="mailto:Xantechs00@gmail.com?subject=Project%20enquiry"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
            >
              Start a conversation
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={sectionHref("#apps")}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white/80 transition-colors hover:border-white/30 hover:text-white"
            >
              See our work
            </a>
          </div>
        </div>

        {/* Columns */}
        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="space-y-5 lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <LogoMark size={44} variant="gradient" className="rounded-[22%] shadow-glow" />
              <span className="flex flex-col leading-none">
                <span className="text-xl font-bold tracking-tight text-white">XANTECHS</span>
                <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.32em] text-white">
                  INNOVATION
                </span>
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-white/55">
              A product studio building offline-first apps, web platforms and data
              products — for ourselves and for clients.
            </p>

            <div className="flex items-center gap-2 pt-1">
              {socials
                .filter((social) => social.label !== "Email")
                .map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target={social.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      aria-label={social.label}
                      title={social.label}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/60 transition-colors hover:border-primary/50 hover:bg-primary/15 hover:text-white"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
            </div>
          </div>

          {/* Products */}
          <div className="space-y-5 lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
              Products
            </h3>
            <ul className="space-y-3">
              {allApps.map((app) => (
                <li key={app.key} className="flex items-center gap-2">
                  <Link
                    to={app.page}
                    className="group flex min-w-0 flex-1 items-center gap-3 rounded-lg text-sm font-medium text-white/60 transition-colors hover:text-white"
                  >
                    {app.icon && (
                      <img
                        src={sizedImg(app.icon, 40)}
                        alt=""
                        loading="lazy"
                        className="h-5 w-5 flex-shrink-0 rounded"
                      />
                    )}
                    <span className="truncate">{app.shortName}</span>
                  </Link>
                  {app.url && (
                    <a
                      href={app.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${app.shortName} on Google Play`}
                      className="text-white/25 transition-colors hover:text-primary"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Studio */}
          <div className="space-y-5 lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
              Studio
            </h3>
            <ul className="space-y-3">
              {studioLinks.map((link) => (
                <li key={link.label}>
                  {link.href.startsWith("/") ? (
                    <Link
                      to={link.href}
                      className="text-sm font-medium text-white/60 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={sectionHref(link.href)}
                      className="text-sm font-medium text-white/60 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-5 lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
              Contact
            </h3>
            <ul className="space-y-4 text-sm">
              <li>
                <a
                  href="mailto:Xantechs00@gmail.com"
                  className="group flex items-start gap-3 text-white/60 transition-colors hover:text-white"
                >
                  <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                  <span className="break-all">Xantechs00@gmail.com</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/60">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <span>Remote · Worldwide</span>
              </li>
              <li className="text-xs text-white/35">Replies within 24 hours</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 md:flex-row">
          <p className="text-xs font-medium text-white/40">
            © {new Date().getFullYear()} XANTECHS INNOVATION. All rights reserved.
          </p>
          <div className="flex items-center gap-6 pr-14 sm:pr-20">
            <p className="hidden text-xs text-white/30 sm:block">
              Offline-first software, built end to end.
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/50 transition-colors hover:text-white"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
