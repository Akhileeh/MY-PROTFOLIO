'use client';

import React from 'react';
import { portfolioData } from '@/data/portfolio';
import { MouseGlow } from '@/components/MouseGlow';
import { motion } from 'framer-motion';
import { Trophy, Globe, Code, Calendar } from 'lucide-react';

const getAchievementIcon = (category: string) => {
  switch (category.toLowerCase()) {
    case 'hackathons':
      return <Trophy className="h-5 w-5 text-amber-500" />;
    case 'coding competitions':
      return <Globe className="h-5 w-5 text-blue-500" />;
    case 'open source':
      return <Code className="h-5 w-5 text-purple-500" />;
    default:
      return <Trophy className="h-5 w-5 text-blue-500" />;
  }
};

export default function Achievements() {
  const achievements = portfolioData.achievements;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  } as const;

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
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
    <section id="achievements" className="py-16 sm:py-20 md:py-24 relative overflow-hidden bg-background">
      {/* Decorative gradient blur shape */}
      <div className="absolute bottom-0 left-0 -z-10 w-96 h-96 rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-10 sm:mb-16 text-center">
          <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400 mb-2">
            07 . HONORS &amp; MILESTONES
          </h2>
          <h3 className="font-extrabold tracking-tight" style={{ fontSize: 'clamp(1.5rem, 5vw, 2.25rem)' }}>
            Key Achievements
          </h3>
        </div>

        {/* Achievements Card Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6"
        >
          {achievements.map((ach) => (
            <motion.div key={ach.id} variants={cardVariants}>
              <MouseGlow className="p-5 sm:p-8 h-full flex flex-col justify-between group">
                <div>
                  {/* Category and Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-bold tracking-widest text-text-muted/60 uppercase">
                      {ach.category}
                    </span>
                    <span className="p-2 bg-slate-50 dark:bg-slate-800/80 border border-card-border/60 rounded-xl group-hover:scale-110 transition-transform">
                      {getAchievementIcon(ach.category)}
                    </span>
                  </div>

                  <h4 className="text-xl font-bold tracking-tight mb-3 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                    {ach.title}
                  </h4>
                  <p className="text-sm text-text-muted leading-relaxed mb-6">
                    {ach.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-card-border/60 flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2.5 py-1 rounded">
                    {ach.award}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] text-text-muted font-medium">
                    <Calendar className="h-3.5 w-3.5" /> {ach.date}
                  </span>
                </div>
              </MouseGlow>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
export { Achievements };
