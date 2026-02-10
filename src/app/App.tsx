import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { Home, Contact } from './pages/Pages'; // Keep Home and Contact from Pages.tsx
import { TechnologyPage } from './pages/TechnologyPage';
import { CompanyPage } from './pages/CompanyPage';
import { CareersPage } from './pages/CareersPage';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/technology" element={<TechnologyPage />} />
        <Route path="/company" element={<CompanyPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <div className="w-full bg-white font-sans antialiased">
        <AnimatedRoutes />
      </div>
    </Router>
  );
}
