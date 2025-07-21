import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import IndividualAuth from "./pages/auth/IndividualAuth";
import AgencyAuth from "./pages/auth/AgencyAuth";
import ImmigrantDashboard from "./pages/ImmigrantDashboard";
import AgencyDashboard from "./pages/AgencyDashboard";
import SubmitCase from "./pages/SubmitCase";
import CaseDetails from "./pages/CaseDetails";
import Profile from "./pages/Profile";
import MessagesPage from "./pages/MessagesPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/auth/individual" element={<IndividualAuth />} />
            <Route path="/auth/agency" element={<AgencyAuth />} />
            <Route path="/immigrant-dashboard" element={<ImmigrantDashboard />} />
            <Route path="/agency-dashboard" element={<AgencyDashboard />} />
            <Route path="/submit-case" element={<SubmitCase />} />
            <Route path="/case/:id" element={<CaseDetails />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/messages" element={<MessagesPage />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
