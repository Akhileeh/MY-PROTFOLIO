'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { portfolioData } from '@/data/portfolio';

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-background border-t border-card-border/80 py-10 sm:py-12 overflow-hidden">
      {/* Grid overlay background on footer */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col items-center gap-5 md:flex-row md:justify-between md:gap-6">
          {/* Logo Name */}
          <div className="text-xl font-bold tracking-tight text-foreground">
            Akhil<span className="font-light text-text-muted">Chandran</span>
          </div>

          {/* Quick links */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-sm text-text-muted">
            <a href="#home" className="hover:text-foreground transition-colors min-h-[44px] flex items-center">Home</a>
            <a href="#about" className="hover:text-foreground transition-colors min-h-[44px] flex items-center">About</a>
            <a href="#projects" className="hover:text-foreground transition-colors min-h-[44px] flex items-center">Projects</a>
            <a href="#contact" className="hover:text-foreground transition-colors min-h-[44px] flex items-center">Contact</a>
          </div>

          {/* Social Profiles */}
          <div className="flex items-center gap-3 sm:gap-4">
            {portfolioData.contact.github && (
              <a
                href={portfolioData.contact.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="p-2.5 border border-card-border hover:border-card-border-hover rounded-full hover:bg-slate-50 dark:hover:bg-slate-800 text-text-muted hover:text-foreground transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center"
              >
                <FaGithub className="h-4 w-4" />
              </a>
            )}
            {portfolioData.contact.linkedin && (
              <a
                href={portfolioData.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 border border-card-border hover:border-card-border-hover rounded-full hover:bg-slate-50 dark:hover:bg-slate-800 text-text-muted hover:text-foreground transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center"
              >
                <FaLinkedin className="h-4 w-4" />
              </a>
            )}
            {portfolioData.contact.instagram && (
              <a
                href={portfolioData.contact.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="p-2.5 border border-card-border hover:border-card-border-hover rounded-full hover:bg-slate-50 dark:hover:bg-slate-800 text-text-muted hover:text-foreground transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center"
              >
                <FaInstagram className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        {/* Bottom divider and copyright */}
        <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-card-border/60 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="text-xs text-text-muted text-center">
            &copy; {currentYear} Akhil Chandran. All rights reserved. Designed with Apple, Stripe, Linear &amp; Vercel in mind.
          </p>
          <p className="text-[10px] text-text-muted/60 uppercase font-bold tracking-widest">
            Production Quality Build
          </p>
        </div>
      </div>

      {/* Floating Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-5 right-5 z-40 p-3.5 min-w-[48px] min-h-[48px] bg-blue-600 dark:bg-cyan-500 text-white dark:text-slate-950 rounded-full shadow-lg hover:shadow-blue-500/30 dark:hover:shadow-cyan-400/20 hover:-translate-y-1 transition-all cursor-pointer focus:outline-none flex items-center justify-center"
          aria-label="Back to Top"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </footer>
  );
}
export { Footer };
