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
import { HOME_SEO, useSEO } from "@/lib/seo";

const Index = () => {
  useSEO(HOME_SEO);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <div className="container mx-auto px-4 py-8">
          <Interactive3DCard />
        </div>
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
