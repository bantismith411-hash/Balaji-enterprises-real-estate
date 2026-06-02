import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-px w-12 bg-secondary"></div>
          <span className="text-secondary font-display font-medium tracking-[0.2em] uppercase text-sm">Get in Touch</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-serif text-primary mb-12">Contact Our Agents</h2>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
          >
            <p className="text-gray-600 mb-10 text-lg font-light leading-relaxed">
              Whether you are looking to buy, sell, or invest, our luxury real estate specialists are ready to provide you with bespoke consultancy. Reach out to us today.
            </p>

            <div className="space-y-8">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-accent rounded-sm flex items-center justify-center text-secondary shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif text-primary text-xl mb-2">Office Address</h4>
                  <p className="text-gray-500 font-light">123 Luxury Boulevard, Suite 500<br/>Beverly Hills, CA 90210</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-accent rounded-sm flex items-center justify-center text-secondary shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif text-primary text-xl mb-2">Phone Number</h4>
                  <p className="text-gray-500 font-light">+91 7644 053 450</p>
                </div>
              </div>

               <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-accent rounded-sm flex items-center justify-center text-secondary shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif text-primary text-xl mb-2">Email Address</h4>
                  <p className="text-gray-500 font-light">inquiries@balajirealestate.com<br/>support@balajirealestate.com</p>
                </div>
              </div>
            </div>
            
            <div className="mt-12">
               <a href="https://wa.me/917644053450" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 rounded-sm font-display font-medium transition-colors shadow-lg">
                  <MessageCircle className="w-5 h-5" />
                  Chat on WhatsApp
               </a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
             initial={{ opacity: 0, x: 30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="bg-primary p-8 md:p-12 rounded-lg"
          >
            <h3 className="text-2xl font-serif text-white mb-8">Send Us a Message</h3>
            <form className="space-y-6">
               <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <input type="text" placeholder="Your Name" className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-secondary transition-colors" />
                  </div>
                  <div>
                    <input type="email" placeholder="Your Email" className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-secondary transition-colors" />
                  </div>
               </div>
               <div>
                  <input type="text" placeholder="Phone Number" className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-secondary transition-colors" />
               </div>
                <div>
                  <select className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-secondary transition-colors appearance-none">
                     <option value="" className="text-primary">I'm interested in...</option>
                     <option value="buy" className="text-primary">Buying Property</option>
                     <option value="sell" className="text-primary">Selling Property</option>
                     <option value="rent" className="text-primary">Renting</option>
                     <option value="invest" className="text-primary">Investment</option>
                  </select>
               </div>
               <div>
                 <textarea rows={4} placeholder="Your Message" className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-secondary transition-colors"></textarea>
               </div>
               <button type="submit" className="w-full bg-secondary hover:bg-white text-primary px-8 py-4 rounded-sm font-display font-medium transition-colors">
                  Submit Inquiry
               </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
