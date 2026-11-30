import { Link } from "react-router-dom";
import { Mail, MapPin } from "lucide-react";
import { allApps, sizedImg } from "@/lib/apps";
import { LogoMark } from "@/components/ui/Logo";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-white/10" style={{ background: "var(--gradient-tech)" }}>
      {/* Subtle Background Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(hsl(217 91% 60%) 1px, transparent 1px),
            linear-gradient(90deg, hsl(217 91% 60%) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />
      
      {/* Gradient glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Brand - Span 5 cols on large screens */}
          <div className="space-y-6 md:col-span-12 lg:col-span-5">
            <div className="flex items-center gap-3">
              <LogoMark
                size={48}
                variant="gradient"
                className="rounded-[22%] shadow-glow"
              />
              <span className="font-bold text-2xl text-white tracking-tight">XANTECHS</span>
            </div>
            <p className="text-white/60 text-base leading-relaxed max-w-sm">
              An independent builder creating thoughtful mobile and web software.
              Private offline tools, connected analytics, and products built to last.
            </p>
          </div>

          {/* Products - Span 3 cols */}
          <div className="space-y-6 md:col-span-6 lg:col-span-4 lg:pl-8">
            <h4 className="font-semibold text-sm text-white uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Products
            </h4>
            <ul className="space-y-4">
              {allApps.map((app) => (
                <li key={app.key}>
                  <Link
                    to={app.page}
                    className="group flex items-center justify-between text-white/60 hover:text-white transition-all duration-300"
                  >
                    <div className="flex items-center gap-3">
                      {app.icon && (
                        <div className="p-1.5 rounded-lg bg-white/5 border border-white/10 group-hover:bg-primary/20 group-hover:border-primary/50 transition-colors">
                          <img
                            src={sizedImg(app.icon, 40)}
                            alt=""
                            loading="lazy"
                            className="w-5 h-5 rounded"
                          />
                        </div>
                      )}
                      <span className="font-medium">{app.shortName}</span>
                    </div>
                    
                    {/* Optional: Add a small link to Play Store if they want to go directly */}
                    <a
                      href={app.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs px-2 py-1 rounded bg-white/5 hover:bg-primary/80 hover:text-white text-white/40 transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Get
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect - Span 4 cols */}
          <div className="space-y-6 md:col-span-6 lg:col-span-3">
            <h4 className="font-semibold text-sm text-white uppercase tracking-widest">Connect</h4>
            <div className="space-y-4">
              <a href="mailto:Xantechs00@gmail.com" className="flex items-center gap-4 p-3 rounded-xl bg-white/5 border border-white/5 hover:border-primary/30 group transition-all duration-300">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                  <Mail className="w-4 h-4 text-white/70 group-hover:text-primary" />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-white/80 group-hover:text-white transition-colors">Email Us</span>
                  <span className="text-xs text-white/50 group-hover:text-white/70 transition-colors">Xantechs00@gmail.com</span>
                </div>
              </a>
              
              <div className="flex items-center gap-4 p-3 rounded-xl bg-white/5 border border-white/5">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-white/70" />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-white/80">Location</span>
                  <span className="text-xs text-white/50">Remote · Worldwide</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm font-medium">
            © {new Date().getFullYear()} XANTECHS Innovations. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-white/40 hover:text-white transition-colors text-sm font-medium">
              Privacy Policy
            </a>
            <a href="#" className="text-white/40 hover:text-white transition-colors text-sm font-medium">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
