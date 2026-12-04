import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import BuildBoards from "@/components/sections/BuildBoards";
import Storyboard from "@/components/sections/Storyboard";
import Solutions from "@/components/sections/Solutions";
import TechStack from "@/components/sections/TechStack";
import Contact from "@/components/sections/Contact";
import ChatBot from "@/components/chat/ChatBot";
import Interactive3DCard from "@/components/ui/Interactive3DCard";
import { useEffect, useState } from "react";
import { HOME_SEO, useSEO } from "@/lib/seo";

const Index = () => {
  useSEO(HOME_SEO);

  // The 3D card needs a desktop-class GPU and ~3 MB of Spline assets, so it
  // never mounts below 768px — phones skip the download entirely.
  const [show3DCard, setShow3DCard] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setShow3DCard(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        {show3DCard && (
          <div className="container mx-auto px-4 py-8">
            <Interactive3DCard />
          </div>
        )}
        <About />
        <BuildBoards />
        <Storyboard />
        <Solutions />
        <TechStack />
        <Contact />
      </main>
      <Footer />
      <ChatBot />
    </div>
  );
};

export default Index;
