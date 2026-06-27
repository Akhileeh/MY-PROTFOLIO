'use client';

import React from 'react';
import { portfolioData } from '@/data/portfolio';
import { MouseGlow } from '@/components/MouseGlow';
import { motion } from 'framer-motion';
import { Calendar, Briefcase, ChevronRight } from 'lucide-react';

export default function Experience() {
  const experiences = portfolioData.experience;

  const getCompanyLogoStyle = (company: string) => {
    switch (company.toLowerCase()) {
      case 'linear technologies':
        return 'from-slate-900 via-slate-800 to-zinc-950 text-white border-zinc-800';
      case 'stripe':
        return 'from-indigo-600 via-purple-600 to-pink-500 text-white border-purple-400/20';
      case 'vercel':
        return 'from-black via-zinc-900 to-black text-white border-zinc-800';
      default:
        return 'from-blue-600 to-cyan-500 text-white border-blue-400/20';
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  } as const;

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: 'easeOut',
      },
    },
  } as const;

  return (
    <section id="experience" className="py-16 sm:py-20 md:py-24 relative overflow-hidden bg-background bg-grid-pattern">
      {/* Decorative glows */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 -z-10 w-96 h-96 rounded-full bg-blue-500/5 blur-[120px] dark:bg-blue-600/5 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-10 sm:mb-16 text-center">
          <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400 mb-2">
            04 . CAREER HISTORY
          </h2>
          <h3 className="font-extrabold tracking-tight" style={{ fontSize: 'clamp(1.5rem, 5vw, 2.25rem)' }}>
            Work Experience
          </h3>
        </div>

        {/* Vertical Timeline Card List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
          className="relative space-y-8 sm:space-y-10 pl-6 sm:pl-8 md:pl-10"
        >
          {/* Vertical track line */}
          <div className="absolute left-[7px] md:left-[11px] top-6 bottom-6 w-0.5 bg-gradient-to-b from-blue-600 via-cyan-500 to-slate-800 opacity-20" />

          {experiences.map((exp) => (
            <motion.div key={exp.id} variants={cardVariants} className="relative group">
              {/* Pulse timeline node indicator */}
              <div className="absolute -left-[24px] md:-left-[32px] top-7 w-4 h-4 rounded-full bg-background border-2 border-blue-600 dark:border-cyan-400 z-10 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-cyan-400 group-hover:scale-125 transition-transform duration-200" />
              </div>

              <MouseGlow className="p-5 sm:p-6 md:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-5 sm:mb-6">
                  {/* Company Info block */}
                  <div className="flex items-center gap-4">
                    {/* Circle Logo Box */}
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center font-extrabold text-sm border shadow-inner bg-gradient-to-br ${getCompanyLogoStyle(
                        exp.company
                      )}`}
                    >
                      {exp.logo}
                    </div>

                    <div>
                      <h4 className="text-lg sm:text-xl font-bold tracking-tight text-foreground flex items-center gap-1.5">
                        {exp.position}
                      </h4>
                      <div className="text-sm font-semibold text-blue-600 dark:text-cyan-400">
                        {exp.company}
                      </div>
                    </div>
                  </div>

                  {/* Duration Badge */}
                  <div className="flex items-center gap-1.5 text-xs text-text-muted bg-slate-50 dark:bg-slate-800/50 border border-card-border px-3 py-1.5 rounded-full self-start md:self-auto">
                    <Calendar className="h-3.5 w-3.5" />
                    {exp.duration}
                  </div>
                </div>

                {/* Achievements List */}
                <ul className="space-y-3 mb-6 text-sm text-foreground/80 leading-relaxed">
                  {exp.description.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5">
                      <ChevronRight className="h-4 w-4 text-blue-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Pills */}
                <div className="pt-4 border-t border-card-border/60">
                  <div className="text-[10px] uppercase font-bold tracking-widest text-text-muted mb-2.5 flex items-center gap-1">
                    <Briefcase className="h-3 w-3" /> Core Stack Used
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800/80 text-foreground/80 hover:text-foreground border border-card-border/50 text-xs transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </MouseGlow>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
export { Experience };
