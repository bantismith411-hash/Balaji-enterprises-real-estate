import React from 'react';
import { motion } from 'motion/react';
import { featuredProperties } from '../data';
import { BedDouble, Bath, Square, MapPin, Heart } from 'lucide-react';

export function Properties() {
  return (
    <section id="properties" className="py-24 bg-white relative">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row max-md:gap-6 justify-between items-end mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-secondary"></div>
              <span className="text-secondary font-display font-medium tracking-[0.2em] uppercase text-sm">Exclusive Listings</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-serif text-primary">Discover Our Featured Properties</h2>
          </motion.div>
          <motion.div
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
          >
             <button className="border border-primary text-primary hover:bg-primary hover:text-white px-6 py-2.5 rounded-sm font-display text-sm transition-colors duration-300">
              View All Properties
            </button>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProperties.map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group cursor-pointer bg-white border border-gray-100 rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative h-[300px] overflow-hidden">
                <img 
                  src={property.image} 
                  alt={property.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
                <div className="absolute top-4 left-4 bg-primary/90 backdrop-blur-sm text-white px-3 py-1 text-xs font-display uppercase tracking-wider rounded-sm">
                  {property.type}
                </div>
                <button className="absolute top-4 right-4 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-500 hover:text-red-500 hover:bg-white transition-colors z-10">
                  <Heart className="w-4 h-4" />
                </button>
              </div>
              
              <div className="p-6">
                <h3 className="font-serif text-xl text-primary mb-2 group-hover:text-secondary transition-colors">{property.title}</h3>
                <div className="flex items-center text-gray-500 mb-6 text-sm">
                  <MapPin className="w-4 h-4 mr-1 shrink-0" />
                  <span className="truncate">{property.location}</span>
                </div>
                
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
                  <div className="flex bg-accent rounded-sm p-2 items-center justify-center gap-2 text-primary">
                    <BedDouble className="w-4 h-4 text-secondary" />
                    <span className="text-sm font-medium">{property.bedrooms}</span>
                  </div>
                  <div className="flex bg-accent rounded-sm p-2 items-center justify-center gap-2 text-primary">
                    <Bath className="w-4 h-4 text-secondary" />
                    <span className="text-sm font-medium">{property.bathrooms}</span>
                  </div>
                  <div className="flex bg-accent rounded-sm p-2 items-center justify-center gap-2 text-primary">
                    <Square className="w-4 h-4 text-secondary" />
                    <span className="text-xs font-medium whitespace-nowrap">{property.area.split(' ')[0]}</span>
                  </div>
                </div>

                <div className="mt-6 w-full flex items-center justify-center border border-gray-200 py-2.5 rounded-sm text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300 font-display text-sm font-medium">
                  View Details
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
