import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { usePageKeywords } from "@/hooks/use-keywords";
import Index from "./pages/Index";
import XantechsPOS from "./pages/XantechsPOS";
import QRScanner from "./pages/QRScanner";
import LinkVault from "./pages/LinkVault";
import AIScorecast from "./pages/AIScorecast";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const PageKeywords = () => {
  usePageKeywords();
  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <PageKeywords />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/pos" element={<XantechsPOS />} />
          <Route path="/qr-ocr" element={<QRScanner />} />
          <Route path="/linkvault" element={<LinkVault />} />
          <Route path="/ai-scorecast" element={<AIScorecast />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
