import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Layout } from "@/components/Layout";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import PublicHome from "./pages/PublicHome";
import Search from "./pages/Search";
import Profile from "./pages/Profile";
import Tree from "./pages/Tree";
import Legend from "./pages/Legend";
import Gallery from "./pages/Gallery";
import Updates from "./pages/Updates";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import MemberForm from "./pages/MemberForm";
import AdminUpdates from "./pages/AdminUpdates";
import { AddMarriagePage, AddRelationPage, MergePage } from "./pages/AdminTools";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Navigate to="/public-home" replace />} />
            <Route path="/public-home" element={<PublicHome />} />
            <Route path="/search" element={<Search />} />
            <Route path="/profile/:id" element={<Profile />} />
            <Route path="/tree/:rootId" element={<Tree />} />
            <Route path="/legend" element={<Legend />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/updates" element={<Updates />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/member-form" element={<ProtectedRoute><MemberForm /></ProtectedRoute>} />
            <Route path="/admin/updates" element={<ProtectedRoute><AdminUpdates /></ProtectedRoute>} />
            <Route path="/admin/marriage" element={<ProtectedRoute><AddMarriagePage /></ProtectedRoute>} />
            <Route path="/admin/relation" element={<ProtectedRoute><AddRelationPage /></ProtectedRoute>} />
            <Route path="/admin/merge" element={<ProtectedRoute><MergePage /></ProtectedRoute>} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
