'use client';

import React, { useState } from 'react';
import { portfolioData, ProjectItem } from '@/data/portfolio';
import { MouseGlow } from '@/components/MouseGlow';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Code } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const CATEGORIES: Array<'All' | ProjectItem['category']> = ['All', 'Web', 'AI', 'Mobile', 'Backend', 'UI/UX'];

const getCategoryGradient = (category: string) => {
  switch (category.toLowerCase()) {
    case 'ai':
      return 'from-purple-600 via-indigo-600 to-pink-500';
    case 'web':
      return 'from-blue-600 via-cyan-500 to-teal-400';
    case 'mobile':
      return 'from-emerald-500 via-teal-500 to-cyan-500';
    case 'backend':
      return 'from-slate-900 via-slate-800 to-zinc-950';
    case 'ui/ux':
      return 'from-pink-500 via-purple-500 to-indigo-500';
    default:
      return 'from-blue-600 to-cyan-500';
  }
};

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectItem['category']>('All');
  const projects = portfolioData.projects;

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="py-16 sm:py-20 md:py-24 relative overflow-hidden bg-background">
      {/* Decorative background glows */}
      <div className="absolute top-1/4 left-0 -z-10 w-96 h-96 rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 -z-10 w-96 h-96 rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-8 sm:mb-12 flex flex-col gap-5 sm:gap-6">
          <div className="text-center">
            <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400 mb-2">
              05 . PORTFOLIO SHOWCASE
            </h2>
            <h3 className="font-extrabold tracking-tight" style={{ fontSize: 'clamp(1.5rem, 5vw, 2.25rem)' }}>
              Featured Projects
            </h3>
          </div>

          {/* Filter Tab bar (Stripe/Linear style) */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-900 rounded-2xl border border-card-border/80">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-3 sm:px-4 py-2 text-xs font-semibold rounded-full transition-all cursor-pointer min-h-[36px] ${
                  activeCategory === cat
                    ? 'text-white dark:text-slate-950 font-bold'
                    : 'text-text-muted hover:text-foreground'
                }`}
              >
                {activeCategory === cat && (
                  <motion.span
                    layoutId="activeFilterBg"
                    className="absolute inset-0 bg-blue-600 dark:bg-cyan-400 rounded-full -z-0"
                    transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid Container with layout transition animations */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="h-full"
              >
                <MouseGlow className="h-full flex flex-col justify-between overflow-hidden group">
                  <div className="w-full">
                    {/* Visual Card Top Header (Dynamic Premium Gradient Mock Image) */}
                    <div
                      className={`relative w-full h-44 bg-gradient-to-br ${getCategoryGradient(
                        project.category
                      )} flex items-center justify-center border-b border-card-border/60 overflow-hidden`}
                    >
                      {/* Grid background on image area */}
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />
                      
                      {/* Interactive floating shapes */}
                      <div className="absolute top-4 left-6 px-2.5 py-1 rounded bg-black/25 backdrop-blur-md text-[10px] font-bold text-white tracking-widest border border-white/10 uppercase">
                        {project.category}
                      </div>

                      <Code className="h-12 w-12 text-white/40 drop-shadow-md group-hover:scale-110 group-hover:rotate-6 transition-all duration-300" />
                    </div>

                    {/* Card Content details */}
                    <div className="p-6">
                      <h4 className="text-xl font-bold tracking-tight mb-2 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                        {project.title}
                      </h4>
                      <p className="text-sm text-text-muted leading-relaxed mb-6">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  {/* Tech stack and links */}
                  <div className="p-6 pt-0">
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded bg-slate-50 dark:bg-slate-800/40 border border-card-border/40 text-[10px] text-foreground/80 font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3 pt-4 border-t border-card-border/50">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 flex items-center justify-center gap-1.5 min-h-[44px] py-2.5 rounded-lg border border-card-border hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold text-foreground transition-all cursor-pointer"
                        >
                          <FaGithub className="h-3.5 w-3.5" />
                          Code
                        </a>
                      )}
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 flex items-center justify-center gap-1.5 min-h-[44px] py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-all cursor-pointer shadow hover:shadow-blue-500/10"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </MouseGlow>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
export { Projects };
