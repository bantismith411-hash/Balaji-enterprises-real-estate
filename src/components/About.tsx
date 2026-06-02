import React from 'react';
import { motion } from 'motion/react';
import { Building2, Users, CheckCircle, Award } from 'lucide-react';

export function About() {
  const stats = [
    { icon: <CheckCircle className="w-6 h-6" />, value: '1,250+', label: 'Properties Sold' },
    { icon: <Users className="w-6 h-6" />, value: '3,800+', label: 'Happy Clients' },
    { icon: <Building2 className="w-6 h-6" />, value: '450+', label: 'Projects Completed' },
    { icon: <Award className="w-6 h-6" />, value: '25+', label: 'Years Experience' },
  ];

  return (
    <section id="about" className="py-24 bg-accent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Images */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 w-4/5">
              <img 
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Modern Architecture" 
                className="shadow-2xl rounded-sm object-cover aspect-[4/5]"
              />
            </div>
            <div className="absolute right-0 bottom-[-10%] w-3/5 z-20 hidden md:block">
              <div className="border-4 border-accent shadow-2xl relative">
                  <div className="absolute inset-0 bg-primary/10 z-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                  alt="Luxury Interior" 
                  className="rounded-sm object-cover aspect-[4/3]"
                />
              </div>
            </div>
            {/* Design elements */}
            <div className="absolute -top-6 -left-6 w-24 h-24 border-t-2 border-l-2 border-secondary/30 z-0 hidden lg:block"></div>
            <div className="absolute -bottom-6 -right-6 w-24 h-24 border-b-2 border-r-2 border-secondary/30 z-0 hidden lg:block"></div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-secondary"></div>
              <span className="text-secondary font-display font-medium tracking-[0.2em] uppercase text-sm">About Our Company</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-serif text-primary mb-6 leading-tight">
              Crafting Your Real Estate Success Story
            </h2>
            
            <p className="text-gray-600 mb-6 text-lg font-light leading-relaxed">
              For over two decades, Balaji Enterprises has been the gold standard in premium real estate. We specialize in uniting discerning clients with extraordinary properties across residential, commercial, and investment sectors.
            </p>
            <p className="text-gray-600 mb-10 font-light leading-relaxed">
              Our foundation is built on trust, transparency, and an unwavering commitment to excellence. Whether you're seeking a luxury home or a strategic commercial asset, our expert team provides unparalleled guidance every step of the way.
            </p>

            <div className="grid grid-cols-2 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="flex flex-col gap-2">
                  <div className="text-secondary mb-1">
                    {stat.icon}
                  </div>
                  <span className="text-3xl font-serif text-primary font-bold">{stat.value}</span>
                  <span className="text-sm font-display text-gray-500 uppercase tracking-wider">{stat.label}</span>
                </div>
              ))}
            </div>

            <button className="mt-12 bg-primary hover:bg-secondary text-white hover:text-primary px-8 py-3.5 rounded-sm font-display font-medium transition-colors duration-300">
              Discover More About Us
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
