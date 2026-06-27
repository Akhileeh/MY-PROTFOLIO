'use client';

import React from 'react';
import { portfolioData } from '@/data/portfolio';
import { MouseGlow } from '@/components/MouseGlow';
import { motion } from 'framer-motion';
import { Code2, Terminal, Server, Database, Cloud, Brain } from 'lucide-react';

// Maps category name to icon helper
const getCategoryIcon = (category: string) => {
  switch (category.toLowerCase()) {
    case 'programming':
      return <Terminal className="h-5 w-5" />;
    case 'frontend':
      return <Code2 className="h-5 w-5" />;
    case 'backend':
      return <Server className="h-5 w-5" />;
    case 'database':
      return <Database className="h-5 w-5" />;
    case 'cloud & devops':
      return <Cloud className="h-5 w-5" />;
    case 'ai & data':
      return <Brain className="h-5 w-5" />;
    default:
      return <Code2 className="h-5 w-5" />;
  }
};

const getCategoryColor = (category: string) => {
  switch (category.toLowerCase()) {
    case 'programming':
      return 'text-blue-500 bg-blue-500/10';
    case 'frontend':
      return 'text-cyan-500 bg-cyan-500/10';
    case 'backend':
      return 'text-indigo-500 bg-indigo-500/10';
    case 'database':
      return 'text-emerald-500 bg-emerald-500/10';
    case 'cloud & devops':
      return 'text-orange-500 bg-orange-500/10';
    case 'ai & data':
      return 'text-purple-500 bg-purple-500/10';
    default:
      return 'text-blue-500 bg-blue-500/10';
  }
};

export default function Skills() {
  const categories = portfolioData.skills;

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
    hidden: { opacity: 0, y: 20 },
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
    <section id="skills" className="py-16 sm:py-20 md:py-24 relative overflow-hidden bg-background">
      {/* Background visual shapes */}
      <div className="absolute top-1/4 right-0 -z-10 w-80 h-80 rounded-full bg-blue-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 -z-10 w-80 h-80 rounded-full bg-purple-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-10 sm:mb-16 text-center">
          <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400 mb-2">
            03 . TECH CAPABILITIES
          </h2>
          <h3 className="font-extrabold tracking-tight" style={{ fontSize: 'clamp(1.5rem, 5vw, 2.25rem)' }}>
            Skills &amp; Expertise Gaps
          </h3>
        </div>

        {/* Skills Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
        >
          {categories.map((cat, idx) => (
            <motion.div key={idx} variants={cardVariants}>
              <MouseGlow className="p-5 sm:p-8 h-full flex flex-col justify-between">
                <div>
                  {/* Category Title & Icon */}
                  <div className="flex items-center gap-3 mb-6">
                    <span className={`p-2.5 rounded-xl ${getCategoryColor(cat.category)}`}>
                      {getCategoryIcon(cat.category)}
                    </span>
                    <h4 className="text-lg font-bold tracking-tight">{cat.category}</h4>
                  </div>

                  {/* Skills List */}
                  <div className="space-y-4">
                    {cat.skills.map((skill, sIdx) => (
                      <div key={sIdx} className="space-y-1.5">
                        <div className="flex justify-between items-center text-sm font-medium">
                          <span className="text-foreground/90">{skill.name}</span>
                          <span className="text-xs text-text-muted">{skill.level}%</span>
                        </div>
                        {/* Progress Bar Track */}
                        <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800/80 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, ease: 'easeOut', delay: sIdx * 0.05 }}
                            className="h-full bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-card-border/60 text-[10px] uppercase font-bold tracking-widest text-text-muted/60">
                  Ready for interactive 3D upgrades
                </div>
              </MouseGlow>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
export { Skills };
