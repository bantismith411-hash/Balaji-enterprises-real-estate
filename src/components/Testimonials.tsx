import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { testimonials } from '../data';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));

  return (
    <section className="py-24 bg-accent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-8 bg-secondary"></div>
            <span className="text-secondary font-display font-medium tracking-[0.2em] uppercase text-sm">Client Stories</span>
            <div className="h-px w-8 bg-secondary"></div>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif text-primary">What Our Clients Say</h2>
        </div>

        <div className="relative max-w-4xl mx-auto bg-white p-8 md:p-14 rounded-xl shadow-lg border border-gray-100">
          <Quote className="absolute top-8 left-8 w-12 h-12 text-accent" />
          
          <div className="relative h-[250px] sm:h-[180px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="text-center px-4 md:px-12"
              >
                <div className="flex justify-center mb-6">
                  <div className="flex gap-1 text-secondary">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-lg md:text-xl text-primary font-serif italic mb-8">
                  "{testimonials[currentIndex].content}"
                </p>
                <div className="flex flex-col items-center">
                  <img 
                    src={testimonials[currentIndex].image} 
                    alt={testimonials[currentIndex].name} 
                    className="w-16 h-16 rounded-full object-cover border-2 border-secondary mb-3"
                  />
                  <h4 className="font-serif text-primary font-semibold">{testimonials[currentIndex].name}</h4>
                  <span className="text-sm text-gray-500 font-display">{testimonials[currentIndex].role}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-2 md:-px-6 w-[calc(100%+3rem)] md:w-[calc(100%+6rem)] -ml-6 md:-ml-12 pointer-events-none">
            <button 
              onClick={prev}
              className="w-12 h-12 rounded-full bg-white shadow-xl border border-gray-100 flex items-center justify-center text-primary hover:text-secondary hover:border-secondary transition-colors pointer-events-auto"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
             <button 
              onClick={next}
              className="w-12 h-12 rounded-full bg-white shadow-xl border border-gray-100 flex items-center justify-center text-primary hover:text-secondary hover:border-secondary transition-colors pointer-events-auto"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
