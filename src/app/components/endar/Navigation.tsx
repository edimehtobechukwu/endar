import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

export function Navigation() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isHome = location.pathname === '/';

  const navLinks = [
    { name: 'Technology', path: '/technology' },
    { name: 'Company', path: '/company' },
    { name: 'Careers', path: '/careers' },
  ];

  return (
    <>
      <nav className="absolute top-0 left-0 w-full z-50 px-8 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <motion.div 
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.6, ease: "circOut" }}
              className="relative w-8 h-8 rounded-full border-2 border-white/50 flex items-center justify-center p-0.5"
            >
              <div className="w-4 h-4 bg-white/80 rounded-full" />
            </motion.div>
            <div className="text-white font-['Oswald'] font-bold text-sm tracking-widest uppercase">
              Endar Molecular
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path} 
                  className={`font-['Oswald'] font-bold text-[10px] tracking-widest uppercase transition-all duration-300 relative
                    ${location.pathname === link.path ? 'text-white' : 'text-white/70 hover:text-white'}
                  `}
                >
                  {link.name}
                  {location.pathname === link.path && (
                    <motion.div 
                      layoutId="underline" 
                      className="absolute -bottom-1 left-0 right-0 h-px bg-white" 
                    />
                  )}
                </Link>
              ))}
            </div>
            <Link to="/contact">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border border-white/30 rounded-full px-6 py-2 text-white font-['Oswald'] font-bold text-[10px] tracking-widest uppercase hover:bg-white/10 transition-colors"
              >
                Contact
              </motion.button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="text-white p-2"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-[#4a2066] p-8 flex flex-col"
          >
            <div className="flex justify-end mb-12">
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white p-2"
              >
                <X size={24} />
              </button>
            </div>
            <div className="flex flex-col gap-8 items-center">
              <Link 
                to="/" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white font-['Oswald'] text-2xl uppercase tracking-widest"
              >
                Home
              </Link>
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-white font-['Oswald'] text-2xl uppercase tracking-widest"
                >
                  {link.name}
                </Link>
              ))}
              <Link 
                to="/contact" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-8 border border-white/30 rounded-full px-10 py-4 text-white font-['Oswald'] font-bold text-sm tracking-widest uppercase hover:bg-white/10"
              >
                Contact
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
