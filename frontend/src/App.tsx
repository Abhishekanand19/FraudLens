import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { AlertsProvider } from "./context/AlertsContext";
import { MainLayout } from "./components/layout/MainLayout";
import { Dashboard } from "./pages/dashboard";
import { AlertsCenter } from "./pages/alerts";
import { GraphView } from "./pages/graph-view";
import { Settings } from "./pages/settings";

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AlertsProvider>
          <MainLayout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/alerts" element={<AlertsCenter />} />
              <Route path="/graph" element={<GraphView />} />
              <Route path="/settings" element={<Settings />} />
              {/* Fallback to dashboard */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </MainLayout>
        </AlertsProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
