'use client';

import React from 'react';
import { portfolioData } from '@/data/portfolio';
import { MouseGlow } from '@/components/MouseGlow';
import { motion } from 'framer-motion';
import { ShieldCheck, ArrowUpRight } from 'lucide-react';

export default function Certifications() {
  const certifications = portfolioData.certifications;

  const getLogoStyle = (org: string) => {
    switch (org.toLowerCase()) {
      case 'amazon web services':
        return 'bg-orange-500/10 text-orange-600 dark:text-orange-400';
      case 'google':
        return 'bg-blue-500/10 text-blue-600 dark:text-blue-400';
      case 'deeplearning.ai (coursera)':
        return 'bg-red-500/10 text-red-600 dark:text-red-400';
      default:
        return 'bg-blue-500/10 text-blue-600';
    }
  };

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
    <section id="certifications" className="py-16 sm:py-20 md:py-24 relative overflow-hidden bg-background bg-grid-pattern">
      {/* Decorative gradient blur */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -z-10 w-80 h-80 rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-10 sm:mb-16 text-center">
          <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400 mb-2">
            06 . PROFESSIONAL CREDENTIALS
          </h2>
          <h3 className="font-extrabold tracking-tight" style={{ fontSize: 'clamp(1.5rem, 5vw, 2.25rem)' }}>
            Licenses &amp; Certifications
          </h3>
        </div>

        {/* Certifications Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
        >
          {certifications.map((cert) => (
            <motion.div key={cert.id} variants={cardVariants}>
              <MouseGlow className="p-6 h-full flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className={`p-2.5 rounded-xl text-sm font-extrabold shadow-sm ${getLogoStyle(cert.organization)}`}>
                      {cert.logo}
                    </span>
                    <ShieldCheck className="h-5 w-5 text-emerald-500 opacity-60 group-hover:opacity-100 transition-opacity" />
                  </div>

                  <h4 className="text-lg font-bold tracking-tight mb-2 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                    {cert.name}
                  </h4>
                  <p className="text-sm font-semibold text-foreground/80 mb-1">{cert.organization}</p>
                  <p className="text-xs text-text-muted">Issued: {cert.issueDate}</p>
                </div>

                <div className="mt-8 pt-4 border-t border-card-border/60">
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-cyan-400 hover:opacity-85 cursor-pointer"
                  >
                    Verify Credential <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </MouseGlow>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
export { Certifications };
