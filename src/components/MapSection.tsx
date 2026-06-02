import React from 'react';
import { motion } from 'motion/react';
import { Building, MapPin, Globe } from 'lucide-react';

export function MapSection() {
  return (
    <section className="h-[600px] relative bg-primary">
      {/* Decorative Interactive Map Placeholder - Using a styled static map representing global/wide reach */}
      <div className="absolute inset-0 opacity-40 mix-blend-luminosity grayscale pointer-events-none">
         <img 
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="City Map" 
            className="w-full h-full object-cover"
         />
      </div>
      <div className="absolute inset-0 bg-primary/80"></div>

      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 lg:px-8 flex flex-col justify-center items-center text-center">
         <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="max-w-3xl"
         >
            <Globe className="w-16 h-16 text-secondary mx-auto mb-6" />
            <h2 className="text-3xl md:text-5xl font-serif text-white mb-6">Prime Locations Across the Globe</h2>
            <p className="text-gray-300 mb-12 text-lg font-light leading-relaxed">
              We operate in the most sought-after neighborhoods and commercial districts. Explore our interactive property map to find listings in your desired zones.
            </p>

            <div className="flex flex-wrap justify-center gap-6">
               <div className="glass-dark px-6 py-4 rounded-sm flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-secondary shadow-[0_0_10px_rgba(212,175,55,0.8)]"></div>
                  <span className="text-white font-medium">Residential Areas</span>
               </div>
               <div className="glass-dark px-6 py-4 rounded-sm flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.8)]"></div>
                  <span className="text-white font-medium">Commercial Areas</span>
               </div>
               <div className="glass-dark px-6 py-4 rounded-sm flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]"></div>
                  <span className="text-white font-medium">Investment Zones</span>
               </div>
            </div>

            <button className="mt-12 bg-white text-primary hover:bg-secondary px-8 py-3.5 rounded-sm font-display font-medium transition-colors duration-300 flex items-center gap-2 mx-auto">
              <MapPin className="w-5 h-5" />
              Open Interactive Map
            </button>
         </motion.div>
      </div>
    </section>
  );
}
