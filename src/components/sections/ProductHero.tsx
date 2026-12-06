import type { ReactNode } from "react";
import { ArrowRight, Download, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProductHeroProps {
  /** Product name, rendered in the gradient accent. */
  name: string;
  /** Rest of the headline, rendered in the foreground colour. */
  tagline: string;
  summary: string;
  icon?: string;
  iconAlt: string;
  installs?: string | null;
  /** Play Store score, shown only when the listing has ratings. */
  rating?: string | null;
  playUrl: string;
  /** Optional small line under the summary, e.g. the Play Store listing name. */
  note?: ReactNode;
  /** Optional small print under the buttons. */
  disclaimer?: string;
  /** Tailwind colour for the top-right glow. */
  accent?: string;
}

/**
 * Shared hero for every product page.
 *
 * All four pages render the same blocks in the same order with the same
 * spacing, top-aligned under the header. Keep new elements inside these
 * slots rather than adding siblings, or the rhythm drifts again.
 */
const ProductHero = ({
  name,
  tagline,
  summary,
  icon,
  iconAlt,
  installs,
  rating,
  playUrl,
  note,
  disclaimer,
  accent = "bg-primary/10",
}: ProductHeroProps) => {
  return (
    <section className="relative min-h-[80vh] gradient-hero overflow-hidden">
      <div className="absolute inset-0 opacity-40" aria-hidden="true">
        <div className={`absolute top-20 right-10 w-72 h-72 ${accent} rounded-full blur-3xl`} />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 pt-28 pb-20 relative z-10">
        <div className="max-w-3xl mx-auto text-center animate-fade-in">
          <div className="inline-flex items-center justify-center gap-2 whitespace-nowrap px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-accent text-accent-foreground text-xs sm:text-sm font-medium">
            <Star className="w-4 h-4 fill-primary text-primary" />
            <span>Live on Google Play</span>
            {installs && (
              <>
                <span className="text-muted-foreground/60">·</span>
                <span>{installs} installs</span>
              </>
            )}
            {rating && (
              <>
                <span className="text-muted-foreground/60">·</span>
                <span className="font-mono">{rating}★</span>
              </>
            )}
          </div>

          {icon && (
            <div className="mt-8 flex justify-center">
              <img
                src={icon}
                alt={iconAlt}
                width={88}
                height={88}
                className="w-22 h-22 rounded-3xl shadow-glow"
              />
            </div>
          )}

          <h1 className="mt-8 text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            <span className="text-gradient">{name}</span>
            <span className="text-foreground"> — {tagline}</span>
          </h1>

          <div className="mt-6">
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">{summary}</p>
            {note && <p className="mt-3 text-sm text-muted-foreground">{note}</p>}
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <a href={playUrl} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="gradient-primary w-full sm:w-auto group">
                <Download className="mr-2 w-5 h-5" />
                Get it on Google Play
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </a>
            <a href="#how-it-works">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                See How It Works
              </Button>
            </a>
          </div>

          {disclaimer && <p className="mt-6 text-xs text-muted-foreground/80">{disclaimer}</p>}
        </div>
      </div>
    </section>
  );
};

export default ProductHero;
