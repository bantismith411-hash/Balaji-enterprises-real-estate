import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Properties } from './components/Properties';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Testimonials } from './components/Testimonials';
import { MapSection } from './components/MapSection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-text-main">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Properties />
        <Services />
        <WhyChooseUs />
        <Testimonials />
        <MapSection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
