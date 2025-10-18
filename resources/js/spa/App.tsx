import { Toaster } from "@spa/components/ui/toaster";
import { Toaster as Sonner } from "@spa/components/ui/sonner";
import { TooltipProvider } from "@spa/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Labs from "./pages/Labs";
import Modules from "./pages/Modules";
import Practicum from "./pages/Practicum";
import PracticumsList from "./pages/PracticumsList";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Labs />} />
          <Route path="/lab/:labId" element={<Modules />} />
          <Route path="/lab/:labId/module/:moduleId/practicum" element={<Practicum />} />
          <Route path="/practicum/:id" element={<Practicum />} />
          <Route path="/practicums" element={<PracticumsList />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
