'use client';

import React from 'react';
import { portfolioData } from '@/data/portfolio';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award } from 'lucide-react';
import { MouseGlow } from '@/components/MouseGlow';

export default function Education() {
  const data = portfolioData.education;

  return (
    <section id="education" className="py-16 sm:py-20 md:py-24 relative overflow-hidden bg-background bg-grid-pattern">
      {/* Decorative gradient spot */}
      <div className="absolute bottom-0 right-0 -z-10 w-96 h-96 rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-10 sm:mb-16 text-center">
          <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400 mb-2">
            02 . ACADEMIC JOURNEY
          </h2>
          <h3 className="font-extrabold tracking-tight" style={{ fontSize: 'clamp(1.5rem, 5vw, 2.25rem)' }}>
            Education Timeline
          </h3>
        </div>

        {/* Timeline container */}
        <div className="relative">
          {/* Timeline Left Line — always left-aligned */}
          <div className="absolute left-4 sm:left-5 top-2 bottom-2 w-0.5 bg-gradient-to-b from-blue-600 via-cyan-500 to-purple-500 opacity-30 dark:opacity-20" />

          {data.map((item) => {
            return (
              <div
                key={item.id}
                className="relative flex flex-col items-start justify-start mb-12 sm:mb-16 last:mb-0"
              >
                {/* Node Dot — always left */}
                <div className="absolute left-4 sm:left-5 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-background border-4 border-blue-600 dark:border-cyan-400 -translate-x-1/2 flex items-center justify-center z-10 top-6">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-cyan-400 animate-ping absolute" />
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-cyan-400" />
                </div>

                {/* Content always flows right of the track */}
                <div className="w-full pl-10 sm:pl-12">
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                  >
                    <MouseGlow className="p-5 sm:p-6 md:p-8">
                      <div className="flex flex-col items-start gap-1.5 mb-4">
                        <span className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-cyan-400">
                          <GraduationCap className="h-4 w-4 shrink-0" />
                          {item.degree}
                        </span>
                        <h4 className="text-lg sm:text-xl font-bold">{item.institution}</h4>
                        <p className="text-sm font-medium text-foreground/80">{item.branch}</p>
                        
                        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-1.5 text-xs text-text-muted">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" /> {item.duration}
                          </span>
                          <span className="flex items-center gap-1 font-semibold text-foreground/80 bg-blue-50 dark:bg-slate-800 px-2 py-0.5 rounded">
                            <Award className="h-3 w-3" /> {item.grade}
                          </span>
                        </div>
                      </div>

                      <p className="text-sm text-text-muted leading-relaxed">
                        {item.description}
                      </p>
                    </MouseGlow>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
export { Education };
