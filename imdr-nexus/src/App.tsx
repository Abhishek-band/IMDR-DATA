import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "@/pages/Login";
import StudentLayout from "@/components/layouts/StudentLayout";
import StudentDashboard from "@/pages/student/Dashboard";
import ProfileForge from "@/pages/student/ProfileForge";
import PlacePrep from "@/pages/student/PlacePrep";
import CaseCracker from "@/pages/student/CaseCracker";
import DocuMind from "@/pages/student/DocuMind";
import AdminLayout from "@/components/layouts/AdminLayout";
import AdminDashboard from "@/pages/admin/Dashboard";
import AdmitFlow from "@/pages/admin/AdmitFlow";
import ContentCraft from "@/pages/admin/ContentCraft";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Login Route */}
          <Route path="/" element={<Login />} />

          {/* Student Portal Routes */}
          <Route path="/student" element={<StudentLayout />}>
            <Route index element={<StudentDashboard />} />
            <Route path="placeprep" element={<PlacePrep />} />
            <Route path="casecracker" element={<CaseCracker />} />
            <Route path="profileforge" element={<ProfileForge />} />
            <Route path="documind" element={<DocuMind />} />
          </Route>
          
          {/* Admin Portal Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="admitflow" element={<AdmitFlow />} />
            <Route path="contentcraft" element={<ContentCraft />} />
          </Route>
          
          {/* 404 - Redirect to Login */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

