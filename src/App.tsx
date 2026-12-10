import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Landing } from './pages/Landing';
import { Dashboard } from './pages/Dashboard';
import { DashboardProvider, useDashboard } from './context/DashboardContext';
import { AnimatePresence } from 'motion/react';

function AppRoutes() {
  const { hasLocalSession } = useDashboard();

  return (
    <Router>
      {/* AnimatePresence for page transitions */}
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={hasLocalSession ? <Navigate to="/dashboard" replace /> : <Landing />} />
          <Route path="/login" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </AnimatePresence>
    </Router>
  );
}

export default function App() {
  return (
    <DashboardProvider>
      <AppRoutes />
    </DashboardProvider>
  );
}
