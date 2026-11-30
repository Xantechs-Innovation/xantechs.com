import { ArrowRight, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import CircuitBackground from "@/components/ui/CircuitBackground";
import { allApps, sizedImg } from "@/lib/apps";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-background">
      <CircuitBackground variant="light" className="opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/10 rounded-full blur-[140px]" />
      {/* Soft background-coloured wash so the animated circuit lines never run
          through the headline or paragraph copy. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[75%] bg-[radial-gradient(ellipse_58%_52%_at_50%_46%,hsl(var(--background))_0%,hsl(var(--background))_48%,transparent_78%)]" />

      <div className="container mx-auto px-4 pt-32 pb-20 relative z-10">
        <div className="max-w-5xl mx-auto text-center space-y-10 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium text-primary">Builder & Maker · Est. 2024</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.02] tracking-tight">
            <span className="text-foreground">Offline Android apps</span>
            <br />
            <span className="text-gradient">built to work anywhere.</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            XANTECHS Innovations builds useful mobile and web software — from private
            offline tools to live football analytics. I ship my own products — {allApps.length} live on Google Play, more in the lab.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <a href="#build">
              <Button size="lg" className="gradient-primary shadow-glow h-12 px-8 text-base group w-full sm:w-auto">
                See my work
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </a>
            <a href="#about">
              <Button size="lg" variant="outline" className="h-12 px-8 text-base border-2 w-full sm:w-auto">
                About me
              </Button>
            </a>
          </div>
        </div>

        {/* App tile row — live Play Store icons + titles */}
        <div className="flex flex-wrap justify-center gap-6 mt-20 max-w-4xl mx-auto">
          {allApps.map((app, i) => (
            <Link
              key={app.key}
              to={app.page}
              className="w-full sm:flex-1 sm:min-w-[320px] sm:max-w-[400px] group relative rounded-2xl border border-border bg-card/70 backdrop-blur-md p-6 shadow-card hover:border-primary/40 hover:-translate-y-1 transition-all duration-500 animate-float"
              style={{ animationDelay: `${i * 0.2}s` }}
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
                  <h3 className="text-base font-bold text-foreground truncate">{app.shortName}</h3>
                  <p className="text-xs uppercase tracking-wider text-primary font-semibold">
                    {app.installs ? `${app.installs} installs · Live` : "Live"}
                  </p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-1 line-clamp-1">{app.title}</p>
              <p className="text-sm text-muted-foreground/80 mb-4 line-clamp-2">
                {app.tagline}
              </p>
              <span className="text-sm font-medium text-primary inline-flex items-center">
                View project
                <ArrowRight className="ml-1 w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ))}
        </div>

        <div className="flex justify-center mt-16">
          <a
            href="#about"
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
            aria-label="Scroll to about"
          >
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
