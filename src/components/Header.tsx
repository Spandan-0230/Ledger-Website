
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useDashboard } from '../context/DashboardContext';

export function Header() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const navigate = useNavigate();
  const { exitDemo, activateSession } = useDashboard();

  const handleStartTracking = () => {
    exitDemo();
    activateSession();
    navigate('/dashboard');
  };

  useEffect(() => {
    const sections = ['dashboard', 'transactions', 'budgets', 'reports'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.2, rootMargin: '-10% 0px -40% 0px' }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { id: 'dashboard', label: 'Dashboard', href: '#' },
    { id: 'transactions', label: 'Transactions', href: '#transactions' },
    { id: 'budgets', label: 'Budgets', href: '#budgets' },
    { id: 'reports', label: 'Reports', href: '#reports' },
  ];

  return (
    <motion.header 
      initial={{ opacity: 0, y: -20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.5 }} 
      className="bg-custom-bg/80 backdrop-blur-md w-full top-0 h-[80px] border-b border-custom-divider z-50 fixed"
    >
      <div className="flex justify-between items-center w-full px-margin-safe max-w-[1728px] mx-auto h-full">
        <div className="flex items-center gap-sm">
          <div className="w-8 h-8 rounded-full border border-custom-text-muted flex items-center justify-center text-on-surface font-h3 font-bold">L</div>
          <span className="font-h3 text-h3 font-bold tracking-tight text-on-surface">Ledger</span>
        </div>
        <nav className="hidden md:flex gap-lg h-full items-center">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                className={`relative flex items-center py-1 font-body-md text-body-md transition-colors duration-200 ${
                  isActive ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
                }`}
                href={link.href}
                onClick={(e) => {
                  if (link.href.startsWith('#')) {
                    e.preventDefault();
                    const targetId = link.href.substring(1);
                    if (targetId) {
                      const el = document.getElementById(targetId);
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    } else {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                    setActiveSection(link.id);
                  }
                }}
              >
                {link.label}
                {isActive && (
                  <motion.div
                    layoutId="header-active-underline"
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-primary rounded-full"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>
        <div className="flex gap-md">
          <button
            onClick={handleStartTracking}
            className="font-body-md text-body-md bg-white text-black px-md py-sm rounded hover:bg-opacity-90 transition-colors duration-200 font-bold cursor-pointer"
          >
            Get Started
          </button>
        </div>
      </div>
    </motion.header>
  );
}
