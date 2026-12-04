import { Layers, Cpu, Workflow, Boxes } from "lucide-react";
import AnimatedBeams from "@/components/ui/AnimatedBeams";

const disciplines = [
  {
    icon: Layers,
    title: "Product design",
    description:
      "From wireframe to ship. Interfaces that prioritize the next tap over the next screen.",
    items: ["Interaction design", "Visual systems", "Brand identity"],
  },
  {
    icon: Cpu,
    title: "Full-stack engineering",
    description:
      "Web, mobile and desktop builds with hard performance budgets — speed, memory and battery treated as features.",
    items: ["React · TypeScript", "Kotlin · Compose", "Electron · Node"],
  },
  {
    icon: Workflow,
    title: "Data & intelligence",
    description:
      "Local-first databases, APIs and on-device ML — so products stay fast, private and useful even offline.",
    items: ["SQLite · SQL", "REST APIs", "On-device ML"],
  },
  {
    icon: Boxes,
    title: "Launch & delivery",
    description:
      "We don't stop at the build. Store listings, web deploys, marketing pages and post-launch iteration.",
    items: ["Play Store · Web deploy", "Marketing sites", "Privacy-first analytics"],
  },
];

const Solutions = () => {
  return (
    <section
      id="craft"
      className="relative py-20 md:py-28 bg-secondary/30 overflow-hidden"
    >
      <div className="absolute inset-0 circuit-pattern" />
      <AnimatedBeams className="opacity-40" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mb-16 space-y-4">
          <p className="text-primary font-semibold tracking-widest uppercase text-xs">
            The Craft
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-[1.05] tracking-tight">
            Four disciplines.<br />
            <span className="text-gradient">One studio.</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            We handle every part of a product in-house. Design, engineering, data and
            go-to-market all sit under one roof — which is why everything we ship looks
            and feels like it belongs together.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5 lg:gap-6">
          {disciplines.map((d, i) => (
            <div
              key={d.title}
              className="group relative p-8 rounded-2xl bg-card/80 backdrop-blur-sm border border-border hover:border-primary/30 hover:shadow-card transition-all duration-500 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative space-y-5">
                <div className="flex items-center justify-between">
                  <div className="w-14 h-14 rounded-xl bg-accent flex items-center justify-center group-hover:gradient-primary group-hover:shadow-glow transition-all duration-500">
                    <d.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors duration-500" />
                  </div>
                  <span className="font-mono text-xs text-muted-foreground/50 tracking-widest">
                    0{i + 1}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                    {d.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {d.description}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-2 pt-2 border-t border-border">
                  {d.items.map((item) => (
                    <li
                      key={item}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-accent/50 text-muted-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solutions;
