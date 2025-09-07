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
          <Route path="/about" element={<About />} />
          <Route path="/team" element={<Team />} />
          <Route path="/certifications" element={<Certifications />} />
          <Route path="/products" element={<Services />} />
          <Route path="/products/services" element={<Services />} />
          <Route path="/products/catalog" element={<Products />} />
          <Route path="/case-studies" element={<Projects />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/consulting-services" element={<ConsultingServices />} />
          <Route path="/maintenance-support" element={<MaintenanceSupport />} />
          <Route path="/get-quote" element={<GetQuote />} />
          <Route path="/products/cleanroom" element={<CleanRoomSolutions />} />
          <Route path="/products/water-treatment" element={<WaterTreatmentSystems />} />
          <Route path="/products/waste-management" element={<WasteManagement />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
