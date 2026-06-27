'use client';

import React from 'react';
import { portfolioData } from '@/data/portfolio';
import { MouseGlow } from '@/components/MouseGlow';
import { motion } from 'framer-motion';
import { Globe, Code2, Database, Cpu, Palette, Sparkles } from 'lucide-react';

const getServiceIcon = (iconName: string) => {
  switch (iconName.toLowerCase()) {
    case 'globe':
      return <Globe className="h-6 w-6" />;
    case 'code':
      return <Code2 className="h-6 w-6" />;
    case 'database':
      return <Database className="h-6 w-6" />;
    case 'cpu':
      return <Cpu className="h-6 w-6" />;
    case 'palette':
      return <Palette className="h-6 w-6" />;
    case 'sparkles':
      return <Sparkles className="h-6 w-6" />;
    default:
      return <Code2 className="h-6 w-6" />;
  }
};

const getIconColor = (iconName: string) => {
  switch (iconName.toLowerCase()) {
    case 'globe':
      return 'text-blue-600 dark:text-blue-400 bg-blue-500/10';
    case 'code':
      return 'text-cyan-600 dark:text-cyan-400 bg-cyan-500/10';
    case 'database':
      return 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/10';
    case 'cpu':
      return 'text-purple-600 dark:text-purple-400 bg-purple-500/10';
    case 'palette':
      return 'text-pink-600 dark:text-pink-400 bg-pink-500/10';
    case 'sparkles':
      return 'text-amber-600 dark:text-amber-400 bg-amber-500/10';
    default:
      return 'text-blue-600 dark:text-blue-400 bg-blue-500/10';
  }
};

export default function Services() {
  const services = portfolioData.services;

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
    <section id="services" className="py-16 sm:py-20 md:py-24 relative overflow-hidden bg-background bg-grid-pattern">
      {/* Visual background glows */}
      <div className="absolute top-1/4 left-0 -translate-y-1/2 -z-10 w-80 h-80 rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-10 sm:mb-16 text-center">
          <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400 mb-2">
            08 . EXPERT SERVICES
          </h2>
          <h3 className="font-extrabold tracking-tight" style={{ fontSize: 'clamp(1.5rem, 5vw, 2.25rem)' }}>
            What I Offer
          </h3>
        </div>

        {/* Services Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
        >
          {services.map((service) => (
            <motion.div key={service.id} variants={cardVariants}>
              <MouseGlow className="p-5 sm:p-8 h-full flex flex-col justify-between group">
                <div>
                  {/* Icon Indicator */}
                  <div className="mb-6 flex">
                    <span className={`p-3.5 rounded-2xl shadow-sm group-hover:scale-105 group-hover:rotate-3 transition-transform ${getIconColor(service.icon)}`}>
                      {getServiceIcon(service.icon)}
                    </span>
                  </div>

                  <h4 className="text-lg sm:text-xl font-bold tracking-tight mb-3 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                    {service.title}
                  </h4>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-card-border/40 flex items-center justify-between">
                  <span className="text-[10px] tracking-wider font-bold text-text-muted/60 uppercase">
                    Premium Scope
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-cyan-400 group-hover:scale-150 transition-transform" />
                </div>
              </MouseGlow>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
export { Services };
