import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Tag, BadgeCheck, Scale, Clock, Zap } from 'lucide-react';

export function WhyChooseUs() {
  const reasons = [
    { icon: <ShieldCheck />, title: 'Trusted Experts', desc: 'Decades of combined experience in luxury real estate.' },
    { icon: <Tag />, title: 'Best Property Deals', desc: 'Exclusive access to off-market and premium listings.' },
    { icon: <BadgeCheck />, title: 'Verified Listings', desc: 'Rigorous vetting process for all properties.' },
    { icon: <Scale />, title: 'Legal Assistance', desc: 'In-house legal team for seamless transactions.' },
    { icon: <Clock />, title: 'Fast Response', desc: 'Dedicated agents available 24/7 for your needs.' },
    { icon: <Zap />, title: 'Transparent Process', desc: 'Clear communication with no hidden fees.' },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-secondary"></div>
              <span className="text-secondary font-display font-medium tracking-[0.2em] uppercase text-sm">The Balaji Advantage</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-serif text-primary mb-8 leading-tight">
              Why Partner With Balaji Enterprises?
            </h2>
            <p className="text-gray-600 mb-10 text-lg font-light">
              We go beyond traditional real estate services. Our approach is holistic, combining market intelligence with personalized care to ensure your real estate journey is exceptional.
            </p>

            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-10">
              {reasons.map((reason, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-accent rounded-full border border-gray-100 flex items-center justify-center text-secondary">
                    {React.cloneElement(reason.icon as React.ReactElement, { className: 'w-5 h-5' })}
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-primary mb-1">{reason.title}</h3>
                    <p className="text-sm text-gray-500 font-light">{reason.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Image Grid */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4 h-full"
          >
            <img 
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
              alt="Luxury home" 
              className="w-full h-full object-cover rounded-sm"
            />
            <div className="grid grid-rows-2 gap-4">
                <img 
                src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                alt="Living room" 
                className="w-full h-full object-cover rounded-sm"
              />
               <div className="bg-primary p-8 rounded-sm flex flex-col justify-center items-center text-center">
                  <span className="text-4xl font-serif text-secondary mb-2">100%</span>
                  <span className="text-white font-display text-sm tracking-wider uppercase">Client Satisfaction</span>
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
