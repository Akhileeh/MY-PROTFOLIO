import React from 'react';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Education } from '@/components/sections/Education';
import { Skills } from '@/components/sections/Skills';
import { Experience } from '@/components/sections/Experience';
import { Projects } from '@/components/sections/Projects';
import { Certifications } from '@/components/sections/Certifications';
import { Achievements } from '@/components/sections/Achievements';
import { Services } from '@/components/sections/Services';
import { Testimonials } from '@/components/sections/Testimonials';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/sections/Footer';
import { portfolioData } from '@/data/portfolio';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Sections stacked sequentially */}
      <Hero />
      <About />
      <Education />
      <Skills />
      <Experience />
      <Projects />
      {portfolioData.certifications.length > 0 && <Certifications />}
      {portfolioData.achievements.length > 0 && <Achievements />}
      {portfolioData.services.length > 0 && <Services />}
      {portfolioData.testimonials.length > 0 && <Testimonials />}
      <Contact />
      <Footer />
    </div>
  );
}
export { Home };
