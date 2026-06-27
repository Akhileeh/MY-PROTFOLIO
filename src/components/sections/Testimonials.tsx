'use client';

import React, { useState, useEffect } from 'react';
import { portfolioData } from '@/data/portfolio';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { MouseGlow } from '@/components/MouseGlow';

const slideVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 160 : -160,
    opacity: 0,
    scale: 0.95,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      x: { type: 'spring' as const, stiffness: 300, damping: 30 },
      opacity: { duration: 0.3 },
      scale: { duration: 0.3 },
    },
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 160 : -160,
    opacity: 0,
    scale: 0.95,
    transition: {
      x: { type: 'spring' as const, stiffness: 300, damping: 30 },
      opacity: { duration: 0.2 },
      scale: { duration: 0.2 },
    },
  }),
};

export default function Testimonials() {
  const testimonials = portfolioData.testimonials;
  const [[page, direction], setPage] = useState([0, 0]);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const touchStartX = React.useRef<number | null>(null);

  const activeIndex = (page % testimonials.length + testimonials.length) % testimonials.length;

  const paginate = (newDirection: number) => {
    setIsAutoPlaying(false); // Stop autoplay when user manually interacts
    setPage([page + newDirection, newDirection]);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setPage([page + 1, 1]);
    }, 6000);
    return () => clearInterval(timer);
  }, [page, isAutoPlaying]);

  const activeItem = testimonials[activeIndex];

  // Touch swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setIsAutoPlaying(false);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      paginate(diff > 0 ? 1 : -1);
    }
    touchStartX.current = null;
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <section id="testimonials" className="py-16 sm:py-20 md:py-24 relative overflow-hidden bg-background">
      {/* Decorative gradient glowing spot */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 -z-10 w-96 h-96 rounded-full bg-blue-500/5 blur-[120px] dark:bg-cyan-600/5 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-10 sm:mb-16 text-center">
          <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400 mb-2">
            09 . CLIENT FEEDBACK
          </h2>
          <h3 className="font-extrabold tracking-tight" style={{ fontSize: 'clamp(1.5rem, 5vw, 2.25rem)' }}>
            Testimonials
          </h3>
        </div>

        {/* Carousel Window — touch swipe enabled */}
        <div
          className="relative min-h-[380px] sm:min-h-[280px] flex items-center justify-center"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={page}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full"
            >
              <MouseGlow className="p-5 sm:p-8 md:p-12 relative">
                {/* Large background Quote mark */}
                <Quote className="absolute top-6 right-8 h-20 w-20 text-slate-200/50 dark:text-slate-800/30 pointer-events-none z-0" />

                <div className="relative z-10 flex flex-col md:flex-row gap-6 md:gap-8 items-start md:items-center">
                  {/* Photo Initials Avatar */}
                  <div className="relative shrink-0">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 opacity-20 blur-sm" />
                    <div className="relative w-16 h-16 rounded-full bg-gradient-to-tr from-blue-600 via-cyan-500 to-purple-500 p-0.5 flex items-center justify-center">
                      <div className="w-full h-full rounded-full bg-card-bg flex items-center justify-center font-bold text-lg text-foreground">
                        {getInitials(activeItem.name)}
                      </div>
                    </div>
                  </div>

                  {/* Review Text content */}
                  <div className="flex-1">
                    <p className="text-base sm:text-lg text-foreground/90 leading-relaxed italic mb-6">
                      &ldquo;{activeItem.review}&rdquo;
                    </p>
                    
                    <div>
                      <h4 className="text-base font-bold text-foreground">{activeItem.name}</h4>
                      <p className="text-xs text-text-muted font-medium">{activeItem.position}</p>
                    </div>
                  </div>
                </div>
              </MouseGlow>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slider Controls */}
        <div className="flex items-center justify-between mt-8">
          {/* Pagination Indicators */}
          <div className="flex items-center gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  const diff = idx - activeIndex;
                  if (diff !== 0) {
                    setIsAutoPlaying(false);
                    setPage([page + diff, diff > 0 ? 1 : -1]);
                  }
                }}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  activeIndex === idx ? 'w-6 bg-blue-600 dark:bg-cyan-400' : 'w-2 bg-card-border-hover'
                }`}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>

          {/* Navigation buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => paginate(-1)}
              className="p-3 border border-card-border hover:border-card-border-hover bg-card-bg rounded-full text-foreground hover:bg-background transition-colors cursor-pointer focus:outline-none"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => paginate(1)}
              className="p-3 border border-card-border hover:border-card-border-hover bg-card-bg rounded-full text-foreground hover:bg-background transition-colors cursor-pointer focus:outline-none"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
export { Testimonials };
