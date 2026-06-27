'use client';

import React from 'react';
import { portfolioData } from '@/data/portfolio';
import { MouseGlow } from '@/components/MouseGlow';
import { motion } from 'framer-motion';
import { Compass, Lightbulb, Activity } from 'lucide-react';

export default function About() {
  const data = portfolioData.about;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  } as const;

  return (
    <section id="about" className="py-16 sm:py-20 md:py-24 relative overflow-hidden bg-background">
      {/* Decorative gradient blur */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -z-10 w-96 h-96 rounded-full bg-cyan-500/5 blur-[120px] dark:bg-cyan-600/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-10 sm:mb-16 text-center md:text-left">
          <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400 mb-2">
            01 . ABOUT ME
          </h2>
          <h3 className="font-extrabold tracking-tight" style={{ fontSize: 'clamp(1.5rem, 5vw, 2.25rem)' }}>
            Professional Summary &amp; Core Values
          </h3>
        </div>

        {/* Bento Grid Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8"
        >
          {/* Main Bio Card */}
          <motion.div variants={itemVariants} className="md:col-span-2 lg:col-span-2">
            <MouseGlow className="p-5 sm:p-8 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <span className="p-2 bg-blue-600/10 text-blue-600 dark:text-cyan-400 rounded-lg">
                    <Compass className="h-5 w-5" />
                  </span>
                  <h4 className="text-lg font-bold">The Journey &amp; Mission</h4>
                </div>
                <p className="text-foreground/90 leading-relaxed mb-6 text-sm sm:text-base">
                  {data.bio}
                </p>
                <p className="text-text-muted leading-relaxed text-sm sm:text-base italic border-l-2 border-blue-600 dark:border-cyan-400 pl-4 py-1">
                  &ldquo;{data.passion}&rdquo;
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-card-border flex items-center justify-between">
                <span className="text-xs text-text-muted">Focusing on high scalability</span>
                <span className="text-xs font-semibold text-blue-600 dark:text-cyan-400 flex items-center gap-1">
                  Continuous Learner
                </span>
              </div>
            </MouseGlow>
          </motion.div>

          {/* Interests Card */}
          <motion.div variants={itemVariants}>
            <MouseGlow className="p-5 sm:p-8 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <span className="p-2 bg-purple-600/10 text-purple-500 rounded-lg">
                    <Lightbulb className="h-5 w-5" />
                  </span>
                  <h4 className="text-lg font-bold">Interests &amp; Specialties</h4>
                </div>
                <p className="text-text-muted text-sm leading-relaxed mb-6">
                  Areas of computer science and technology that excite me and where I dedicate my continuous development.
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {data.interests.map((interest, idx) => (
                    <span
                      key={idx}
                      className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-background border border-card-border hover:border-card-border-hover text-foreground/80 hover:text-foreground transition-colors cursor-default"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
                {data.languages && data.languages.length > 0 && (
                  <div className="mt-6">
                    <h5 className="text-xs font-bold uppercase text-text-muted tracking-widest mb-3">Languages</h5>
                    <div className="flex flex-wrap gap-2.5">
                      {data.languages.map((lang, idx) => (
                        <span
                          key={`lang-${idx}`}
                          className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-blue-600/10 text-blue-600 dark:bg-cyan-500/10 dark:text-cyan-400 border border-blue-600/20 cursor-default"
                        >
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <div className="mt-8 pt-6 border-t border-card-border text-xs text-text-muted">
                Always learning new standards
              </div>
            </MouseGlow>
          </motion.div>
        </motion.div>

        {/* Career Goals & Core Values Row */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6"
        >
          {/* Card 1: Value 1 */}
          {data.values.map((val, idx) => (
            <motion.div key={idx} variants={itemVariants}>
              <MouseGlow className="p-5 sm:p-8 h-full flex flex-col justify-between group">
                <div>
                  <div className="mb-4 text-xs font-extrabold tracking-widest text-text-muted/60 uppercase">
                    Core Value 0{idx + 1}
                  </div>
                  <h4 className="text-lg font-bold mb-3 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                    {val.title}
                  </h4>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {val.desc}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-card-border/40 flex justify-between items-center">
                  <span className="h-1.5 w-12 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400" />
                  <Activity className="h-4 w-4 text-text-muted/40 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors" />
                </div>
              </MouseGlow>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
export { About };
