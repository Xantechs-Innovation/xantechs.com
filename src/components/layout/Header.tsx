import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LogoMark } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";
import { byPage } from "@/lib/apps";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const [activeSection, setActiveSection] = useState("");
  const location = useLocation();

  const currentApp = byPage[location.pathname];
  const isAppPage = !!currentApp;

  const mainLinks = [
    { href: "#about", label: "About" },
    { href: "#build", label: "Build" },
    { href: "#process", label: "Process" },
    { href: "#craft", label: "Craft" },
    { href: "#stack", label: "Stack" },
    { href: "#contact", label: "Contact" },
  ];

  const appLinks = [
    { href: "#how-it-works", label: "How It Works" },
  ];

  const links = isAppPage ? appLinks : mainLinks;

  useEffect(() => {
    const handleScroll = () => {
      setIsAtTop(window.scrollY <= 20);

      // Determine active section
      const sections = links
        .map((link) => document.getElementById(link.href.replace("#", "")))
        .filter(Boolean) as HTMLElement[];

      let currentActiveId = "";
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        // Check if section is within view (120px offset to account for header)
        if (rect.top <= 150 && rect.bottom >= 150) {
          currentActiveId = section.id;
        }
      }

      // Clear active state if we are at the very top
      if (window.scrollY < 50) {
        currentActiveId = "";
      }

      setActiveSection(currentActiveId);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, [links]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pt-4 px-4 lg:pt-6 pointer-events-none">
      <div
        className={cn(
          "mx-auto max-w-6xl rounded-[2rem] transition-all duration-500 border pointer-events-auto",
          isAtTop
            ? "bg-background/20 backdrop-blur-md border-border/20 shadow-sm"
            : "bg-background/80 backdrop-blur-xl border-border/50 shadow-xl shadow-black/5"
        )}
      >
        <div className="container mx-auto px-4 lg:px-6">
          <nav className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group shrink-0">
              <LogoMark
                size={36}
                variant="gradient"
                className="rounded-[22%] shadow-soft group-hover:shadow-glow transition-shadow duration-300"
              />
              <span className="hidden sm:flex flex-col justify-center leading-none">
                <span className="font-bold text-lg lg:text-xl text-foreground tracking-tight">
                  XANTECHS
                </span>
                <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Innovation
                </span>
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center justify-center flex-1 gap-1 mx-8">
              {links.map((link) => {
                const isActive = activeSection === link.href.replace("#", "");
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "text-sm font-medium px-4 py-2 rounded-full transition-all duration-300",
                      isActive
                        ? "bg-accent text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                    )}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>

            {/* Desktop Buttons */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              {isAppPage ? (
                <>
                  <Link to="/">
                    <Button
                      variant="ghost"
                      className="rounded-full text-sm font-medium hover:bg-accent text-muted-foreground hover:text-foreground transition-all"
                    >
                      Back to XANTECHS
                    </Button>
                  </Link>
                  <a
                    href={currentApp.url || "https://play.google.com/store"}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_20px_rgba(59,130,246,0.2)] hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] transition-all border border-primary/50 px-6">
                      Get on Google Play
                    </Button>
                  </a>
                </>
              ) : (
                <>
                  <a href="#build">
                    <Button
                      variant="ghost"
                      className="rounded-full text-sm font-medium hover:bg-accent text-muted-foreground hover:text-foreground transition-all"
                    >
                      View work
                    </Button>
                  </a>
                  <a href="#contact">
                    <Button className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_20px_rgba(59,130,246,0.2)] hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] transition-all border border-primary/50 px-6">
                      Say hello
                    </Button>
                  </a>
                </>
              )}
            </div>

            {/* Mobile Menu Toggle Button */}
            <button
              className="lg:hidden p-2 -mr-2 text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </nav>

          {/* Mobile Navigation Dropdown */}
          <div
            className={cn(
              "lg:hidden overflow-hidden transition-all duration-500 ease-in-out",
              isOpen ? "max-h-[500px] opacity-100 pb-6" : "max-h-0 opacity-0"
            )}
          >
            <div className="flex flex-col gap-1 pt-4 border-t border-border/50">
              {links.map((link) => {
                const isActive = activeSection === link.href.replace("#", "");
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "transition-all font-medium py-3 px-4 rounded-xl",
                      isActive
                        ? "bg-accent text-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </a>
                );
              })}
              <div className="flex flex-col gap-3 pt-6 mt-2">
                {isAppPage ? (
                  <>
                    <Link to="/" onClick={() => setIsOpen(false)}>
                      <Button
                        variant="ghost"
                        className="w-full justify-center rounded-xl bg-accent/50 hover:bg-accent text-foreground"
                      >
                        Back to XANTECHS
                      </Button>
                    </Link>
                    <a
                      href={currentApp.url || "https://play.google.com/store"}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button className="w-full rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_20px_rgba(59,130,246,0.2)] border border-primary/50">
                        Get on Google Play
                      </Button>
                    </a>
                  </>
                ) : (
                  <>
                    <a href="#build" onClick={() => setIsOpen(false)}>
                      <Button
                        variant="ghost"
                        className="w-full justify-center rounded-xl bg-accent/50 hover:bg-accent text-foreground"
                      >
                        View work
                      </Button>
                    </a>
                    <a href="#contact" onClick={() => setIsOpen(false)}>
                      <Button className="w-full rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_20px_rgba(59,130,246,0.2)] border border-primary/50">
                        Say hello
                      </Button>
                    </a>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
