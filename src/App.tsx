import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Landing } from './pages/Landing';
import { Dashboard } from './pages/Dashboard';
import { DashboardProvider } from './context/DashboardContext';
import { AnimatePresence } from 'motion/react';

export default function App() {
  return (
    <DashboardProvider>
      <Router>
        {/* AnimatePresence for page transitions */}
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </AnimatePresence>
      </Router>
    </DashboardProvider>
  );
}
