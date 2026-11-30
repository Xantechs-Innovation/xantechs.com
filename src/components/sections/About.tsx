import { ChevronRight } from "lucide-react";
import CircuitBackground from "@/components/ui/CircuitBackground";
import { LogoMark } from "@/components/ui/Logo";

const focus = [
  "Designing and shipping my own products, end to end",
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
            About Me
          </h2>
          <div className="w-16 h-1 rounded-full gradient-primary mx-auto" />
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
          {/* Left — portrait */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm">
              <div className="absolute -inset-1.5 rounded-[2rem] bg-gradient-to-br from-primary via-primary/50 to-primary/20 opacity-70 blur-md" />
              <div className="relative rounded-[1.75rem] overflow-hidden border-2 border-primary/40 shadow-glow aspect-[4/5] bg-gradient-to-br from-card via-accent/40 to-card flex items-center justify-center">
                <div className="absolute inset-0 circuit-dots opacity-40" />
                <LogoMark
                  size={180}
                  variant="gradient"
                  className="relative rounded-[24%] shadow-glow animate-float"
                />
              </div>
            </div>
          </div>

          {/* Right — content */}
          <div className="lg:col-span-7 space-y-8">
            <p className="text-2xl md:text-3xl font-semibold text-muted-foreground leading-snug">
              Independent product builder and developer with a focus on{" "}
              <span className="text-foreground">web, mobile, and desktop software</span>.
            </p>

            {/* Mission callout */}
            <blockquote className="relative bg-secondary/40 border-l-4 border-primary rounded-r-xl px-6 py-5">
              <p className="text-base md:text-lg italic text-muted-foreground">
                Building thoughtful software that respects your time and data — from
                offline tools that work anywhere to connected football analytics.
              </p>
            </blockquote>

            {/* Bio */}
            <p className="text-muted-foreground text-lg leading-relaxed">
              I design and ship my own products end to end — from the first wireframe to
              the Play Store listing. Blending solid engineering with a clear point of
              view, I build fast, functional tools, whether a point-of-sale for a corner
              shop, a private link organizer, or an AI football analytics app. Every
              product is held to the same standard.
            </p>

            {/* Current Focus */}
            <div className="pt-2">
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

            {/* Core Technologies & Skills */}
            <div className="pt-4">
              <h3 className="text-lg font-bold text-foreground mb-4">Core Technologies & Skills</h3>
              <ul className="space-y-3">
                {skills.map((skill) => (
                  <li key={skill.category} className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground leading-relaxed">
                      <strong className="text-foreground font-semibold">{skill.category}:</strong> {skill.items}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
