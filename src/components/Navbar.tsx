import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone } from 'lucide-react';

import { Logo } from './Logo';

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Properties', href: '#properties' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="absolute top-0 left-0 right-0 z-50 bg-transparent py-6">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <Logo className="w-12 h-12 transform group-hover:scale-105 transition-transform duration-500" />
          <div className="flex flex-col">
            <span className="font-serif text-xl font-bold tracking-wide text-white">
              Balaji<span className="text-secondary">.</span>
            </span>
            <span className="text-[0.65rem] uppercase tracking-[0.2em] font-display text-gray-200">
              Enterprises
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-white/90 hover:text-secondary transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:+917644053450" className="flex items-center gap-2 text-white hover:text-secondary transition-colors">
              <Phone className="w-4 h-4" />
              <span className="text-sm font-medium pr-4 border-r border-white/20">+91 7644 053 450</span>
            </a>
            <button className="bg-secondary text-primary px-6 py-2.5 rounded-sm font-display font-medium text-sm hover:bg-white transition-colors duration-300">
              Get Appraised
            </button>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-primary shadow-xl border-t border-white/10 md:hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-white hover:text-secondary text-lg font-medium py-2 border-b border-white/10"
                >
                  {link.name}
                </a>
              ))}
              <button className="bg-secondary text-primary px-6 py-3 mt-4 rounded-sm font-display font-medium text-sm w-full">
                Get Appraised
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
