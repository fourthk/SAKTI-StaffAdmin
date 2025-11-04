import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "./components/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import ChangeManagement from "./pages/ChangeManagement";
import ChangeManagementDetail from "./pages/ChangeManagementDetail";
import ChangeManagementCalendar from "./pages/ChangeManagementCalendar";
import ChangeManagementForm from "./pages/ChangeManagementForm";
import CMDBDinas from "./pages/CMDBDinas";
import CMDBCategoryDinas from "./pages/CMDBCategoryDinas";
import CMDBSubCategoryDinas from "./pages/CMDBSubCategoryDinas";
import CMDBDetailDinas from "./pages/CMDBDetailDinas";
import CMDBHistoryDinas from "./pages/CMDBHistoryDinas";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<DashboardLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/change-management" element={<ChangeManagement />} />
            <Route path="/change-management/detail/:id" element={<ChangeManagementDetail />} />
            <Route path="/change-management/form/:id" element={<ChangeManagementForm />} />
            <Route path="/change-management/calendar" element={<ChangeManagementCalendar />} />

            {/* Compatibility redirects from old /cmdb routes (optional) */}
            <Route path="/cmdb" element={<Navigate to="/cmdb-dinas" replace />} />
            <Route path="/cmdb/:category" element={<Navigate to="/cmdb-dinas/:category" replace />} />
            <Route path="/cmdb/detail/:id" element={<Navigate to="/cmdb-dinas/detail/:id" replace />} />
            <Route path="/cmdb/history/:id" element={<Navigate to="/cmdb-dinas/history/:id" replace />} />

            {/* New CMDB Dinas routes */}
            <Route path="/cmdb-dinas" element={<CMDBDinas />} />
            <Route path="/cmdb-dinas/:category" element={<CMDBCategoryDinas />} />
            <Route path="/cmdb-dinas/:category/:subcategory" element={<CMDBSubCategoryDinas />} />
            <Route path="/cmdb-dinas/detail/:id" element={<CMDBDetailDinas />} />
            <Route path="/cmdb-dinas/history/:id" element={<CMDBHistoryDinas />} />
          </Route>

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;