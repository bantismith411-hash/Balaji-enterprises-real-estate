import React from 'react';
import { motion } from 'motion/react';

export function Hero() {
  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-primary/40 sm:bg-primary/30 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent z-10" />
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: 'easeOut' }}
          src="https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
          alt="Luxury Real Estate"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 w-full flex flex-col items-center text-center mt-20">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-secondary font-display font-medium tracking-[0.2em] uppercase text-sm mb-6"
        >
          Welcome to Luxury Living
        </motion.span>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-4xl md:text-6xl lg:text-7xl font-serif text-white mb-6 leading-tight max-w-4xl"
        >
          Find Your Dream Property with <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-yellow-200">
            Balaji Enterprises
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-white/90 max-w-2xl mb-12 font-light"
        >
          Trusted Real Estate Partner for Residential, Commercial & Investment Properties.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-12 flex gap-4 md:gap-8 flex-wrap justify-center"
        >
            <a href="#properties" className="border border-white/30 hover:bg-white/10 text-white px-8 py-3 rounded-none font-display text-sm tracking-wider uppercase transition-colors backdrop-blur-sm">
                Explore Listings
            </a>
            <a href="#contact" className="border-b border-secondary text-secondary hover:text-white hover:border-white px-2 py-3 rounded-none font-display text-sm tracking-wider uppercase transition-colors">
                Contact an Agent
            </a>
        </motion.div>
      </div>
    </section>
  );
}
