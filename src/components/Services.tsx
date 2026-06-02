import React from 'react';
import { motion } from 'motion/react';
import { Home, Key, Map, HandCoins, Building, FileText } from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: <Key className="w-8 h-8" />,
      title: 'Buy Property',
      description: 'Find your perfect home or investment property with our curated listings and expert guidance.'
    },
    {
      icon: <Home className="w-8 h-8" />,
      title: 'Sell Property',
      description: 'Maximize your property value with our strategic marketing and extensive buyer network.'
    },
    {
      icon: <Map className="w-8 h-8" />,
      title: 'Rent Property',
      description: 'Discover premium rental properties that match your lifestyle and budget requirements.'
    },
    {
      icon: <HandCoins className="w-8 h-8" />,
      title: 'Property Investment',
      description: 'Build your wealth with tailored real estate investment strategies and market insights.'
    },
    {
      icon: <Building className="w-8 h-8" />,
      title: 'Property Valuation',
      description: 'Get accurate, market-driven valuations for your residential or commercial properties.'
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: 'Real Estate Consultation',
      description: 'Professional advice on legalities, market trends, and property management.'
    }
  ];

  return (
    <section id="services" className="py-24 bg-primary relative overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <div className="h-px w-8 bg-secondary"></div>
            <span className="text-secondary font-display font-medium tracking-[0.2em] uppercase text-sm">Our Expertise</span>
            <div className="h-px w-8 bg-secondary"></div>
          </motion.div>
          <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-serif text-white mb-6"
          >
            Comprehensive Real Estate Services
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-dark p-8 rounded-lg group hover:-translate-y-2 transition-all duration-300 cursor-pointer"
            >
              <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-secondary mb-6 group-hover:bg-secondary group-hover:text-primary transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-serif text-white mb-3">{service.title}</h3>
              <p className="text-gray-400 font-light leading-relaxed mb-6">
                {service.description}
              </p>
              <div className="flex items-center text-secondary font-display text-sm font-medium opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                Learn More <span className="ml-2">→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
