import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import { TooltipProvider } from "@/components/ui/tooltip";
import { StoreProvider } from "@/lib/store";
import AdminDashboard from "@/pages/AdminDashboard";
import PublicSite from "@/pages/PublicSite";
import NotFound from "@/pages/NotFound";

export default function App() {
  return (
    <StoreProvider>
      <TooltipProvider delayDuration={150}>
        <HashRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/admin/overview" replace />} />
            <Route path="/admin" element={<Navigate to="/admin/overview" replace />} />
            <Route path="/admin/:tab" element={<AdminDashboard />} />
            <Route path="/public" element={<Navigate to="/public/home" replace />} />
            <Route path="/public/:tab" element={<PublicSite />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </HashRouter>
      </TooltipProvider>
    </StoreProvider>
  );
}
