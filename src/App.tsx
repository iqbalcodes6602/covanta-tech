import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ScrollToTop } from "./components/ScrollToTop";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import Products from "./pages/Products";
import Projects from "./pages/Projects";
import Clients from "./pages/Clients";
import Resources from "./pages/Resources";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";
import ConsultingServices from "./pages/ConsultingServices";
import MaintenanceSupport from "./pages/MaintenanceSupport";
import GetQuote from "./pages/GetQuote";
import NotFound from "./pages/NotFound";
import CleanRoomSolutions from "./pages/CleanRoomSolutions";
import WaterTreatmentSystems from "./pages/WaterTreatmentSystems";
import WasteManagement from "./pages/WasteManagement";
import Team from "./pages/Team";
import Certifications from "./pages/Certifications";
import ChatBot from "./components/Chatbot";

const queryClient = new QueryClient();
export const EMAIl_KEY = "7779a4f5-dac5-4950-bcf0-cb2db7ec22ae"

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <ChatBot />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          
          <Route path="/about" element={<About />} />
          <Route path="/about/team" element={<Team />} />
          <Route path="/about/certifications" element={<Certifications />} />

          <Route path="/products" element={<Products />} />
          <Route path="/products/cleanroom" element={<CleanRoomSolutions />} />
          <Route path="/products/water-treatment" element={<WaterTreatmentSystems />} />
          <Route path="/products/waste-management" element={<WasteManagement />} />

          <Route path="/services" element={<Services />} />
          <Route path="/services/consulting-services" element={<ConsultingServices />} />
          <Route path="/services/maintenance-support" element={<MaintenanceSupport />} />
          
          <Route path="/company/case-studies" element={<Projects />} />
          <Route path="/company/projects" element={<Projects />} />
          <Route path="/company/clients" element={<Clients />} />
          <Route path="/company/resources" element={<Resources />} />
          <Route path="/company/careers" element={<Careers />} />

          <Route path="/get-quote" element={<GetQuote />} />
          <Route path="/contact" element={<Contact />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
