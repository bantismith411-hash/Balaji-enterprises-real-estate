import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, MessageCircle } from 'lucide-react';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="bg-primary pt-20 pb-10 border-t border-white/10 text-white relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-3 group mb-6 inline-flex">
              <Logo className="w-12 h-12" />
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold tracking-wide text-white">
                  Balaji<span className="text-secondary">.</span>
                </span>
                <span className="text-[0.65rem] uppercase tracking-[0.2em] font-display text-gray-300">
                  Enterprises
                </span>
              </div>
            </a>
            <p className="text-gray-400 font-light mb-6 text-sm leading-relaxed">
              Premium real estate services redefining luxury living and strategic investments across the globe.
            </p>
            <div className="flex shrink-0 gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-secondary hover:text-primary hover:border-secondary transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-secondary hover:text-primary hover:border-secondary transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-secondary hover:text-primary hover:border-secondary transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-secondary hover:text-primary hover:border-secondary transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-xl mb-6 text-white">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Featured Properties', 'Our Agents', 'Careers', 'Contact'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-secondary text-sm font-light transition-colors flex items-center gap-2">
                    <span className="w-1 h-1 bg-secondary rounded-full"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

           {/* Services */}
           <div>
            <h4 className="font-serif text-xl mb-6 text-white">Services</h4>
            <ul className="space-y-4">
              {['Residential Consulting', 'Commercial Rentals', 'Plot Acquisitions', 'Investment Strategy', 'Property Valuation', 'Legal Advisory'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-secondary text-sm font-light transition-colors flex items-center gap-2">
                     <span className="w-1 h-1 bg-secondary rounded-full"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif text-xl mb-6 text-white">Newsletter</h4>
            <p className="text-gray-400 font-light mb-4 text-sm leading-relaxed">
              Subscribe to our newsletter to receive the latest updates and exclusive property listings.
            </p>
            <form className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-secondary transition-colors"
              />
              <button className="bg-secondary text-primary px-4 py-3 rounded-sm font-display font-medium text-sm hover:bg-white transition-colors">
                Subscribe Now
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm font-light text-center md:text-left">
            &copy; {new Date().getFullYear()} Balaji Enterprises Real Estate. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500 font-light">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp */}
      <a 
        href="https://wa.me/917644053450" 
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform duration-300"
        aria-label="Contact on WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
      </a>
    </footer>
  );
}
