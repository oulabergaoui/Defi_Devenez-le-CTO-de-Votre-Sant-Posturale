import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Traceability from "./pages/Traceability";
import LlmRag from "./pages/LlmRag";
import TvrMethod from "./pages/TvrMethod";
import UseCases from "./pages/UseCases";
import Benefits from "./pages/Benefits";
import Future from "./pages/Future";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/traceability" element={<Traceability />} />
          <Route path="/llm-rag" element={<LlmRag />} />
          <Route path="/tvr-method" element={<TvrMethod />} />
          <Route path="/use-cases" element={<UseCases />} />
          <Route path="/benefits" element={<Benefits />} />
          <Route path="/future" element={<Future />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
