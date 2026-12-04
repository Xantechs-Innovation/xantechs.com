import { Code2, Globe, Smartphone, Database } from "lucide-react";
import CircuitBackground from "@/components/ui/CircuitBackground";

const groups = [
  {
    icon: Code2,
    title: "Languages",
    items: ["Java", "Python", "C++", "C#", "VB.NET", "PHP", "TypeScript", "JavaScript"],
  },
  {
    icon: Globe,
    title: "Web",
    items: ["HTML5", "CSS3", "TypeScript", "JavaScript"],
  },
  {
    icon: Smartphone,
    title: "Mobile",
    items: ["Android", "Kotlin", "Swift", "Flutter", "Xamarin"],
  },
  {
    icon: Database,
    title: "Databases",
    items: ["SQL Server", "MySQL"],
  },
];

const TechStack = () => {
  return (
    <section id="stack" className="relative py-20 md:py-28 bg-background overflow-hidden">
      <CircuitBackground variant="light" className="opacity-25" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <p className="text-primary font-semibold tracking-widest uppercase text-xs">
            Tech Stack
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-[1.05] tracking-tight">
            Tools of the <span className="text-gradient">trade</span>.
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            The languages and technologies we build with across web, mobile, desktop and data.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 max-w-6xl mx-auto">
          {groups.map((g) => (
            <div
              key={g.title}
              className="group relative p-7 rounded-2xl bg-card/80 backdrop-blur-sm border border-border hover:border-primary/30 hover:shadow-card transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-xl bg-accent flex items-center justify-center mb-5 group-hover:gradient-primary group-hover:shadow-glow transition-all duration-500">
                <g.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors duration-500" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">{g.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li
                    key={item}
                    className="text-sm font-medium px-3 py-1.5 rounded-lg bg-accent/50 text-accent-foreground hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
