import { useState, useEffect, useRef } from "react";
import { Globe, LayoutDashboard, MonitorSmartphone, Smartphone } from "lucide-react";
import CircuitBackground from "@/components/ui/CircuitBackground";

/**
 * "What I Build" — an animated storyboard of platforms XANTECHS ships.
 * A developer sits at a workstation and the product builds itself on his
 * monitor: Website → Web App → Desktop App → Android App.
 *
 * Each board is its own SVG scene. The active scene is keyed on the index so
 * it fully remounts when selected, replaying its build animation from frame 0.
 */

type Board = {
  key: string;
  label: string;
  icon: typeof Globe;
  accent: string; // hsl triplet for the scene accent
  title: string;
  description: string;
  tags: string[];
  Scene: () => JSX.Element;
};

/* ----------------------------- Workstation --------------------------------- */
// A professional developer seated in an office chair at a desk, typing, facing
// a monitor. `screen` is the per-board build animation drawn inside the screen
// (local coordinate space: 160 × 100, origin at the top-left of the display).
const Workstation = ({ accent, screen }: { accent: string; screen: JSX.Element }) => (
  <svg viewBox="0 0 400 280" className="w-full h-full" role="img" aria-label="Developer at a workstation building software">
    {/* floor shadow */}
    <ellipse cx="200" cy="248" rx="156" ry="11" fill="hsl(220 30% 10% / 0.10)" />

    {/* office chair — backrest, headrest, armrests (behind the developer) */}
    <rect x="80" y="120" width="52" height="86" rx="16" fill="#2b3550" />
    <rect x="92" y="92" width="28" height="34" rx="13" fill="#33405f" />
    <rect x="62" y="176" width="20" height="9" rx="4" fill="#33405f" />
    <rect x="130" y="176" width="20" height="9" rx="4" fill="#33405f" />

    {/* developer — torso + head (gentle breathing) */}
    <g className="anim-bob">
      {/* neck */}
      <rect x="98" y="120" width="16" height="20" rx="6" fill="#e2ab7e" />
      {/* shirt / torso */}
      <path d="M72 202 v-42 a34 34 0 0 1 68 0 v42 Z" fill={`hsl(${accent})`} />
      <path d="M72 202 v-42 a34 34 0 0 1 68 0 v42 Z" fill="hsl(0 0% 100% / 0.08)" />
      {/* collar */}
      <path d="M98 138 l8 13 l8 -13 Z" fill="hsl(0 0% 100% / 0.28)" />
      {/* lanyard badge — a professional touch */}
      <rect x="104" y="150" width="4" height="20" fill="hsl(0 0% 100% / 0.3)" />
      <rect x="98" y="168" width="16" height="12" rx="2" fill="hsl(0 0% 100% / 0.85)" />
      {/* head */}
      <circle cx="106" cy="106" r="22" fill="#f2c9a4" />
      {/* hair */}
      <path d="M83 104 a23 23 0 0 1 46 0 q-9 -13 -23 -13 q-14 0 -23 13 Z" fill="#33261f" />
      {/* glasses */}
      <circle cx="100" cy="107" r="6.5" fill="hsl(210 40% 98% / 0.25)" stroke="#27324d" strokeWidth="1.8" />
      <circle cx="116" cy="107" r="6.5" fill="hsl(210 40% 98% / 0.25)" stroke="#27324d" strokeWidth="1.8" />
      <path d="M106.5 107 h3" stroke="#27324d" strokeWidth="1.8" />
      {/* eyes (blink) */}
      <g className="anim-blink">
        <circle cx="100" cy="107" r="2.4" fill="#27324d" />
        <circle cx="116" cy="107" r="2.4" fill="#27324d" />
      </g>
      {/* smile */}
      <path d="M100 118 q6 5 12 0" stroke="#27324d" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </g>

    {/* monitor */}
    <ellipse cx="292" cy="198" rx="32" ry="5" fill="#141a2b" />
    <rect x="285" y="176" width="14" height="24" rx="3" fill="#2b3550" />
    <rect x="204" y="64" width="178" height="118" rx="13" fill="#0d1424" stroke={`hsl(${accent} / 0.5)`} strokeWidth="2" />
    <rect x="212" y="72" width="162" height="102" rx="6" fill="#0a0f1c" />
    <circle cx="293" cy="178" r="2" fill={`hsl(${accent})`} />
    {/* per-board build animation, clipped to the display */}
    <g transform="translate(213, 73)">
      <clipPath id="screenClip">
        <rect x="0" y="0" width="160" height="100" rx="5" />
      </clipPath>
      <g clipPath="url(#screenClip)">{screen}</g>
    </g>

    {/* desk */}
    <rect x="22" y="196" width="356" height="13" rx="4" fill="#1b2236" />
    <rect x="22" y="196" width="356" height="3" rx="2" fill="hsl(0 0% 100% / 0.06)" />
    <rect x="22" y="209" width="356" height="6" fill="#131929" />

    {/* keyboard + mouse */}
    <rect x="118" y="189" width="78" height="13" rx="3" fill="#2a3450" />
    <g fill="hsl(0 0% 100% / 0.12)">
      <rect x="123" y="192" width="6" height="3" rx="1" />
      <rect x="132" y="192" width="6" height="3" rx="1" />
      <rect x="141" y="192" width="6" height="3" rx="1" />
      <rect x="150" y="192" width="6" height="3" rx="1" />
      <rect x="159" y="192" width="6" height="3" rx="1" />
      <rect x="168" y="192" width="6" height="3" rx="1" />
      <rect x="177" y="192" width="14" height="3" rx="1" />
    </g>
    <ellipse cx="212" cy="196" rx="8" ry="5" fill="#2a3450" />

    {/* forearms + hands on the keyboard (typing) */}
    <g className="anim-type">
      <path d="M96 162 q-6 18 26 28" stroke="#e2ab7e" strokeWidth="11" fill="none" strokeLinecap="round" />
      <path d="M120 162 q4 18 36 26" stroke="#f2c9a4" strokeWidth="11" fill="none" strokeLinecap="round" />
      <circle cx="128" cy="190" r="6" fill="#f2c9a4" />
      <circle cx="160" cy="188" r="6" fill="#f2c9a4" />
    </g>
  </svg>
);

/* ------------------------------- 01 Website -------------------------------- */
// A web page assembles on screen, then a LIVE badge lights up.
const WebsiteScreen = () => (
  <g className="anim-screen">
    <rect x="0" y="0" width="160" height="100" fill="#ffffff" />
    {/* browser chrome */}
    <rect x="0" y="0" width="160" height="16" fill="hsl(217 91% 55%)" />
    <circle cx="7" cy="8" r="2" fill="#fff" />
    <circle cx="14" cy="8" r="2" fill="#fff" />
    <circle cx="21" cy="8" r="2" fill="#fff" />
    <rect x="30" y="4" width="88" height="8" rx="4" fill="hsl(0 0% 100% / 0.35)" />
    {/* hero + content blocks pop in */}
    <rect className="anim-pop" style={{ animationDelay: "0.2s" }} x="8" y="24" width="144" height="26" rx="4" fill="hsl(217 91% 90%)" />
    <circle className="anim-pop" style={{ animationDelay: "0.35s" }} cx="26" cy="37" r="7" fill="hsl(217 91% 60%)" />
    <rect className="anim-pop" style={{ animationDelay: "0.45s" }} x="40" y="33" width="70" height="9" rx="3" fill="hsl(217 60% 70%)" />
    <rect className="anim-pop" style={{ animationDelay: "0.6s" }} x="8" y="58" width="92" height="7" rx="3" fill="hsl(217 25% 86%)" />
    <rect className="anim-pop" style={{ animationDelay: "0.72s" }} x="8" y="70" width="74" height="7" rx="3" fill="hsl(217 25% 86%)" />
    <rect className="anim-pop" style={{ animationDelay: "0.84s" }} x="8" y="82" width="58" height="7" rx="3" fill="hsl(217 25% 86%)" />
    <rect className="anim-pop" style={{ animationDelay: "0.9s" }} x="110" y="58" width="42" height="31" rx="5" fill="hsl(217 91% 85%)" />
    {/* LIVE badge */}
    <g className="anim-live" style={{ animationDelay: "1s" }}>
      <rect x="118" y="2" width="38" height="12" rx="6" fill="#16a34a" />
      <circle cx="126" cy="8" r="2.6" fill="#fff" />
      <text x="132" y="11" fontSize="7" fontWeight="700" fill="#fff" fontFamily="sans-serif">LIVE</text>
    </g>
  </g>
);

/* ------------------------------- 02 Web App -------------------------------- */
const WebAppScreen = () => (
  <g className="anim-screen">
    <rect x="0" y="0" width="160" height="100" fill="#0f172a" />
    {/* header */}
    <rect x="0" y="0" width="160" height="16" fill="hsl(160 84% 39%)" />
    <circle cx="8" cy="8" r="3" fill="#fff" />
    <rect x="16" y="5" width="44" height="6" rx="3" fill="hsl(0 0% 100% / 0.6)" />
    <circle className="anim-live" cx="150" cy="8" r="3.2" fill="#4ade80" />
    {/* stat cards */}
    <rect className="anim-pop" style={{ animationDelay: "0.2s" }} x="8" y="24" width="44" height="26" rx="5" fill="hsl(160 55% 18%)" />
    <rect className="anim-pop" style={{ animationDelay: "0.35s" }} x="58" y="24" width="44" height="26" rx="5" fill="hsl(160 55% 18%)" />
    <rect className="anim-pop" style={{ animationDelay: "0.5s" }} x="108" y="24" width="44" height="26" rx="5" fill="hsl(160 55% 18%)" />
    {/* growing bar chart */}
    {[
      { x: 14, h: 18, d: 0.6 },
      { x: 30, h: 34, d: 0.74 },
      { x: 46, h: 12, d: 0.88 },
      { x: 62, h: 40, d: 1.02 },
      { x: 78, h: 24, d: 1.16 },
      { x: 94, h: 44, d: 1.3 },
    ].map((b) => (
      <rect
        key={b.x}
        className="anim-bar"
        style={{ animationDelay: `${b.d}s` }}
        x={b.x}
        y={92 - b.h}
        width="10"
        height={b.h}
        rx="2"
        fill="hsl(160 84% 45%)"
      />
    ))}
    {/* live-processing gear */}
    <circle className="anim-gear" cx="134" cy="74" r="11" fill="none" stroke="hsl(160 84% 45%)" strokeWidth="3.5" strokeDasharray="5 4" />
  </g>
);

/* ----------------------------- 03 Desktop App ------------------------------ */
const DesktopScreen = () => (
  <g className="anim-screen">
    <rect x="0" y="0" width="160" height="100" fill="hsl(258 40% 16%)" />
    {/* app window */}
    <g className="anim-pop">
      <rect x="16" y="14" width="128" height="74" rx="6" fill="#ffffff" />
      <rect x="16" y="14" width="128" height="15" rx="6" fill="hsl(258 70% 60%)" />
      <rect x="16" y="22" width="128" height="7" fill="hsl(258 70% 60%)" />
      <circle cx="25" cy="21" r="2.4" fill="#ff5f57" />
      <circle cx="33" cy="21" r="2.4" fill="#febc2e" />
      <circle cx="41" cy="21" r="2.4" fill="#28c840" />
      {/* sidebar */}
      <rect x="16" y="29" width="38" height="59" fill="hsl(258 55% 95%)" />
      {[36, 48, 60, 72].map((y, i) => (
        <rect key={y} className="anim-pop" style={{ animationDelay: `${0.3 + i * 0.12}s` }} x="23" y={y} width="24" height="6" rx="3" fill="hsl(258 70% 72%)" />
      ))}
      {/* content lines */}
      {[34, 46, 58, 70].map((y, i) => (
        <rect key={y} className="anim-pop" style={{ animationDelay: `${0.5 + i * 0.12}s` }} x="62" y={y} width={74 - i * 10} height="7" rx="3.5" fill="hsl(258 28% 88%)" />
      ))}
      {/* settings gear */}
      <circle className="anim-gear-rev" cx="132" cy="40" r="8" fill="none" stroke="hsl(258 70% 60%)" strokeWidth="3" strokeDasharray="4 4" />
    </g>
  </g>
);

/* ----------------------------- 04 Android App ------------------------------ */
const AndroidScreen = () => (
  <g className="anim-screen">
    <rect x="0" y="0" width="160" height="100" fill="hsl(28 40% 14%)" />
    {/* phone / emulator */}
    <g className="anim-pop">
      <rect x="56" y="6" width="48" height="88" rx="11" fill="#0f172a" stroke="hsl(28 90% 55%)" strokeWidth="2" />
      <rect x="61" y="14" width="38" height="72" rx="5" fill="#111827" />
      <rect x="74" y="9" width="12" height="3" rx="1.5" fill="#0f172a" />
      {/* status bar */}
      <rect x="61" y="14" width="38" height="7" fill="hsl(28 90% 55%)" />
      {/* app grid */}
      {[
        { x: 66, y: 26, d: 0.3 },
        { x: 76, y: 26, d: 0.4 },
        { x: 86, y: 26, d: 0.5 },
        { x: 66, y: 38, d: 0.6 },
        { x: 76, y: 38, d: 0.7 },
        { x: 86, y: 38, d: 0.8 },
      ].map((a) => (
        <rect key={`${a.x}-${a.y}`} className="anim-pop" style={{ animationDelay: `${a.d}s` }} x={a.x} y={a.y} width="8" height="8" rx="2" fill="hsl(28 90% 55%)" />
      ))}
      {/* install progress */}
      <rect x="66" y="58" width="28" height="6" rx="3" fill="#1f2937" />
      <rect className="anim-progress" x="66" y="58" height="6" rx="3" fill="hsl(28 90% 55%)" />
      {/* installed check */}
      <g className="anim-live" style={{ animationDelay: "2.2s" }}>
        <circle cx="80" cy="76" r="8" fill="#16a34a" />
        <path d="M76 76 l3 3 l5 -6" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
  </g>
);

/* --------------------------------- Data ------------------------------------ */
const boards: Board[] = [
  {
    key: "website",
    label: "Website",
    icon: Globe,
    accent: "217 91% 55%",
    title: "Marketing & business websites",
    description:
      "Fast, responsive, SEO-ready sites built from scratch — landing pages, portfolios and brand sites that load quick and look sharp on every screen.",
    tags: ["React · Vite", "Tailwind CSS", "Responsive", "SEO-ready"],
    Scene: () => <Workstation accent="217 91% 55%" screen={<WebsiteScreen />} />,
  },
  {
    key: "webapp",
    label: "Web App",
    icon: LayoutDashboard,
    accent: "160 84% 39%",
    title: "Full-stack web applications",
    description:
      "Interactive dashboards, admin panels and SaaS tools with real-time data, auth and APIs — the kind of web app a business actually runs on.",
    tags: ["TypeScript", "REST / API", "Auth", "Dashboards"],
    Scene: () => <Workstation accent="160 84% 39%" screen={<WebAppScreen />} />,
  },
  {
    key: "desktop",
    label: "Desktop App",
    icon: MonitorSmartphone,
    accent: "258 70% 60%",
    title: "Cross-platform desktop apps",
    description:
      "Native-feeling desktop software for Windows, macOS and Linux — offline-capable tools that live on the desktop, not just in a browser tab.",
    tags: ["Electron", "Offline-first", "Windows · macOS", "Auto-update"],
    Scene: () => <Workstation accent="258 70% 60%" screen={<DesktopScreen />} />,
  },
  {
    key: "android",
    label: "Android App",
    icon: Smartphone,
    accent: "28 90% 55%",
    title: "Production Android apps",
    description:
      "End-to-end Android products — designed, engineered and shipped to the Play Store. Four live apps spanning private offline tools and connected football analytics.",
    tags: ["Kotlin · Compose · Flutter", "Play Store", "Offline & live data", "Statistical ML"],
    Scene: () => <Workstation accent="28 90% 55%" screen={<AndroidScreen />} />,
  },
];

/* ------------------------------- Component --------------------------------- */
const BuildBoards = () => {
  const [active, setActive] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.25 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Keep cycling steadily so no board lingers; manual clicks just reset the timer.
  useEffect(() => {
    if (!isVisible) return;
    const interval = setInterval(() => setActive((p) => (p + 1) % boards.length), 3400);
    return () => clearInterval(interval);
  }, [isVisible, active]);

  const board = boards[active];

  return (
    <section
      ref={sectionRef}
      id="build"
      className="relative py-20 md:py-28 bg-background overflow-hidden"
    >
      <CircuitBackground variant="light" className="opacity-25" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <p className="text-primary font-semibold tracking-widest uppercase text-xs">
            What We Build
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-[1.05] tracking-tight">
            One studio.<br />
            <span className="text-gradient">Every platform.</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            From a marketing site to a Play Store app — we design and ship across the
            web, desktop and mobile. Watch it come together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-6xl mx-auto">
          {/* Animated stage */}
          <div className="order-2 lg:order-1">
            <div
              className="build-stage relative rounded-3xl border border-border bg-card/70 backdrop-blur-md shadow-card p-4 sm:p-6 aspect-[4/3] overflow-hidden transition-colors duration-500 cursor-pointer"
              style={{ boxShadow: `0 20px 60px -20px hsl(${board.accent} / 0.35)` }}
            >
              <div
                className="absolute inset-0 opacity-60"
                style={{
                  background: `radial-gradient(circle at 70% 30%, hsl(${board.accent} / 0.12), transparent 60%)`,
                }}
              />
              {/* key forces remount → animation replays on board change */}
              <div key={board.key} className="relative w-full h-full">
                <board.Scene />
              </div>
            </div>
          </div>

          {/* Selector + copy */}
          <div className="order-1 lg:order-2 space-y-6">
            <div className="grid grid-cols-2 gap-3">
              {boards.map((b, i) => {
                const Icon = b.icon;
                const isOn = i === active;
                return (
                  <button
                    key={b.key}
                    onClick={() => setActive(i)}
                    className={`group flex items-center gap-3 p-4 rounded-xl border text-left transition-all duration-300 ${
                      isOn
                        ? "border-transparent shadow-glow text-white"
                        : "border-border bg-card/60 hover:border-primary/30 text-foreground"
                    }`}
                    style={isOn ? { background: `hsl(${b.accent})` } : undefined}
                    aria-pressed={isOn}
                  >
                    <Icon className={`w-5 h-5 flex-shrink-0 ${isOn ? "text-white" : "text-primary"}`} />
                    <span className="font-semibold text-sm">{b.label}</span>
                  </button>
                );
              })}
            </div>

            <div key={board.key} className="space-y-4 animate-fade-in">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                {board.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {board.description}
              </p>
              <ul className="flex flex-wrap gap-2 pt-1">
                {board.tags.map((tag) => (
                  <li
                    key={tag}
                    className="text-xs font-mono px-3 py-1.5 rounded-md bg-accent/60 text-accent-foreground"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            {/* progress dots */}
            <div className="flex gap-2 pt-2">
              {boards.map((b, i) => (
                <button
                  key={b.key}
                  onClick={() => setActive(i)}
                  aria-label={`Show ${b.label}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === active ? "w-8 bg-primary" : "w-2 bg-border hover:bg-primary/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BuildBoards;
