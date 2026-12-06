import { Link } from "react-router-dom";
import { ArrowRight, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import CircuitBackground from "@/components/ui/CircuitBackground";
import { allApps, sizedImg, totalInstalls } from "@/lib/apps";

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
        <div className="max-w-5xl mx-auto text-center animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium text-primary">
              Product studio · {allApps.length} apps live on Google Play
            </span>
          </div>

          <h1 className="mt-8 text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.02] tracking-tight">
            <span className="text-foreground">Custom software</span>
            <br />
            <span className="text-gradient">built to work anywhere.</span>
          </h1>

          <p className="mt-7 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            XANTECHS INNOVATION designs, builds and ships mobile, web and desktop software
            for companies — apps, internal tools and data products, from concept to
            production.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#contact">
              <Button size="lg" className="gradient-primary shadow-glow h-12 px-8 text-base group w-full sm:w-auto">
                Start a project
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </a>
            <a href="#apps">
              <Button size="lg" variant="outline" className="h-12 px-8 text-base border-2 w-full sm:w-auto">
                See our work
              </Button>
            </a>
          </div>

          {/* Proof, not a promise: the four shipped apps, one tap from the fold. */}
          <div className="mt-10 flex flex-col items-center gap-3">
            <div className="flex items-center gap-3" role="list" aria-label="Our apps on Google Play">
              {allApps.map((app) => (
                <Link
                  key={app.key}
                  to={app.page}
                  role="listitem"
                  title={`${app.shortName} — open project`}
                  className="rounded-2xl transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  {app.icon && (
                    <img
                      src={sizedImg(app.icon, 96)}
                      alt={`${app.shortName} app icon`}
                      loading="eager"
                      className="h-12 w-12 rounded-2xl ring-1 ring-black/5 shadow-soft"
                    />
                  )}
                </Link>
              ))}
            </div>
            <p className="text-xs font-medium text-muted-foreground">
              {new Intl.NumberFormat("en-US").format(totalInstalls)}+ installs across{" "}
              {allApps.length} live apps
            </p>
          </div>
        </div>

        {/* Apps live in the About section, so the work sits with the studio. */}
        <div className="flex justify-center mt-14">
          <a
            href="#about"
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
            aria-label="Scroll to about"
          >
            <span className="text-xs uppercase tracking-widest">Meet the studio</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
