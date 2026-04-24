import { lazy, Suspense } from "react";
import { Toaster } from "@spa/components/ui/toaster";
import { Toaster as Sonner } from "@spa/components/ui/sonner";
import { TooltipProvider } from "@spa/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Loader2 } from "lucide-react";

// Lazy-loaded route components for Code Splitting
const Labs = lazy(() => import("./pages/Labs"));
const Modules = lazy(() => import("./pages/Modules"));
const Practicum = lazy(() => import("./pages/Practicum"));
const PracticumsList = lazy(() => import("./pages/PracticumsList"));
const Pretest = lazy(() => import("./pages/Pretest"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes cache cleanup
      refetchOnWindowFocus: false, // Prevents unnecessary refetching
      retry: 2, // Auto retry twice on failure
    },
  },
});

const AppLoadingFallback = () => (
  <div className="min-h-screen bg-background flex flex-col items-center justify-center space-y-4">
    <Loader2 className="h-8 w-8 animate-spin text-primary" />
    <p className="text-sm text-muted-foreground animate-pulse">Memuat aplikasi...</p>
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Suspense fallback={<AppLoadingFallback />}>
          <Routes>
            <Route path="/" element={<Labs />} />
            <Route path="/lab/:labId" element={<Modules />} />
            <Route path="/lab/:labId/module/:moduleId/practicum" element={<Practicum />} />
            <Route path="/practicum/:id" element={<Practicum />} />
            <Route path="/practicums" element={<PracticumsList />} />
            <Route path="/pretest" element={<Pretest />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
