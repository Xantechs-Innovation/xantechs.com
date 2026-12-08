import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index";
import XantechsPOS from "./pages/XantechsPOS";
import QRScanner from "./pages/QRScanner";
import LinkVault from "./pages/LinkVault";
import AIScorecast from "./pages/AIScorecast";
import SmallBusinessAppDevelopment from "./pages/SmallBusinessAppDevelopment";
import SaasDevelopment from "./pages/SaasDevelopment";
import WebsiteDevelopment from "./pages/WebsiteDevelopment";
import DesktopAppDevelopment from "./pages/DesktopAppDevelopment";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/pos" element={<XantechsPOS />} />
          <Route path="/qr-ocr" element={<QRScanner />} />
          <Route path="/linkvault" element={<LinkVault />} />
          <Route path="/ai-scorecast" element={<AIScorecast />} />
          <Route path="/saas-development" element={<SaasDevelopment />} />
          <Route path="/services" element={<Navigate to="/saas-development" replace />} />
          <Route path="/website-development" element={<WebsiteDevelopment />} />
          <Route path="/desktop-app-development" element={<DesktopAppDevelopment />} />
          <Route
            path="/mobile-app-developer-for-small-business"
            element={<SmallBusinessAppDevelopment />}
          />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
