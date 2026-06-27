'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { portfolioData } from '@/data/portfolio';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, Star } from 'lucide-react';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [typedText, setTypedText] = useState('');
  const [titleIndex, setTitleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const data = portfolioData.hero;

  // Typing Effect
  useEffect(() => {
    const currentFullTitle = data.titles[titleIndex];
    let timer: NodeJS.Timeout;
    
    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText((prev) => prev.slice(0, -1));
      }, 40);
    } else {
      timer = setTimeout(() => {
        setTypedText((prev) => currentFullTitle.slice(0, prev.length + 1));
      }, 75);
    }

    if (!isDeleting && typedText === currentFullTitle) {
      timer = setTimeout(() => setIsDeleting(true), 2500); // Wait before starting delete
    } else if (isDeleting && typedText === '') {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setTitleIndex((prev) => (prev + 1) % data.titles.length);
      }, 100);
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, titleIndex, data.titles]);

  // Floating Canvas Particles (GSAP style canvas implementation)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Array<{
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;
    }> = [];

    const handleResize = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      const count = Math.min(Math.floor(canvas.width / 22), 65); // Adaptive density
      const colors = ['rgba(37, 99, 235, 0.15)', 'rgba(6, 182, 212, 0.15)', 'rgba(168, 85, 247, 0.15)'];
      
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2.5 + 0.8,
          speedX: (Math.random() - 0.5) * 0.4,
          speedY: (Math.random() - 0.5) * 0.4,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
    };

    const mouse = { x: -1000, y: -1000 };
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    handleResize();

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p) => {
        // Apply slight pull to cursor if in range
        if (mouse.x > 0) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 180) {
            p.x += dx * 0.005;
            p.y += dy * 0.005;
          }
        }

        p.x += p.speedX;
        p.y += p.speedY;

        // Bound check
        if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
        if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      });

      // Draw connecting webs if close
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(37, 99, 235, ${0.1 * (1 - dist / 100)})`;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const triggerResumeDownload = () => {
    // Generate dummy resume file
    const docText = `ALEX MERCER - Full-Stack & AI Software Engineer\n\nEmail: alex.mercer@example.com\nPortfolio: http://localhost:3000\n\nThis is a mock resume document representing a premium software engineer portfolio.`;
    const blob = new Blob([docText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Alex_Mercer_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center justify-center pt-20 pb-12 overflow-hidden bg-grid-pattern"
    >
      {/* Dynamic Interactive Particle Background */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none w-full h-full" />

      {/* Decorative Radial glow spots */}
      <div className="absolute top-1/4 left-1/4 -z-10 w-[45vw] h-[45vw] rounded-full bg-blue-500/5 blur-[120px] dark:bg-blue-600/5 animate-glow-pulse" />
      <div className="absolute bottom-1/4 right-1/4 -z-10 w-[35vw] h-[35vw] rounded-full bg-purple-500/5 blur-[100px] dark:bg-purple-600/5 animate-glow-pulse" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center flex flex-col items-center w-full">
        {/* Profile Image with Pulsing borders */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative mb-8 sm:mb-10"
        >
          <div className="absolute inset-0 rounded-[24px] bg-gradient-to-r from-blue-600 to-cyan-500 opacity-30 blur-lg" />
          <div className="relative p-1 bg-gradient-to-tr from-blue-600 via-cyan-400 to-purple-500 rounded-[24px] shadow-2xl">
            <div className="p-0.5 bg-background rounded-[22px]">
              <div className="relative w-40 h-56 sm:w-52 sm:h-72 lg:w-60 lg:h-80 rounded-[20px] overflow-hidden">
                <Image
                  src="/profile.png"
                  alt={data.name}
                  fill
                  sizes="(max-width: 640px) 160px, (max-width: 1024px) 208px, 240px"
                  priority
                  className="object-cover object-[center_20%]"
                />
              </div>
            </div>
          </div>
          {/* Badge */}
          <span className="absolute -bottom-4 -right-2 sm:-right-4 bg-blue-600 text-white dark:bg-cyan-500 dark:text-slate-950 px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-bold tracking-wider flex items-center gap-1.5 shadow-xl border-2 border-background whitespace-nowrap z-10">
            <Star className="h-3 w-3 fill-current" /> AVAILABLE FOR HIRE
          </span>
        </motion.div>

        {/* Introduction Metadata */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          className="font-extrabold tracking-tight mb-4 leading-tight"
          style={{ fontSize: 'clamp(2rem, 8vw, 4.5rem)' }}
        >
          Hi, I&apos;m <span className="gradient-text">{data.name}</span>
        </motion.h1>

        {/* Dynamic Typing Title */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="h-9 sm:h-12 flex items-center justify-center mb-5 sm:mb-6 px-2"
        >
          <p className="font-semibold tracking-tight text-foreground/80 text-center break-words w-full" style={{ fontSize: 'clamp(1rem, 4vw, 1.875rem)' }}>
            {typedText}
            <span className="inline-block w-[2px] sm:w-[3px] h-5 sm:h-8 bg-blue-600 dark:bg-cyan-400 ml-1 sm:ml-1.5 animate-[pulse_1s_infinite]">|</span>
          </p>
        </motion.div>

        {/* Short Bio Intro */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-sm sm:text-base md:text-xl text-text-muted max-w-2xl leading-relaxed mb-8 sm:mb-10 px-2"
        >
          {data.introduction}
        </motion.p>

        {/* Interactive CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center w-full sm:w-auto px-2"
        >
          <button
            onClick={() => handleScrollTo('projects')}
            className="group w-full sm:w-auto min-h-[44px] px-6 sm:px-7 py-3 sm:py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold transition-all shadow-lg hover:shadow-blue-500/25 flex items-center justify-center gap-2 cursor-pointer text-sm sm:text-base"
          >
            View Projects
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1.5 transition-transform duration-200" />
          </button>

          <button
            onClick={() => handleScrollTo('contact')}
            className="w-full sm:w-auto min-h-[44px] px-6 sm:px-7 py-3 sm:py-3.5 border border-card-border hover:border-card-border-hover bg-card-bg hover:bg-background/80 text-foreground rounded-full font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm text-sm sm:text-base"
          >
            <Mail className="h-4 w-4" />
            Contact Me
          </button>

          {data.resumeUrl && data.resumeUrl !== '#' && (
            <button
              onClick={triggerResumeDownload}
              className="w-full sm:w-auto min-h-[44px] px-6 sm:px-7 py-3 sm:py-3.5 border border-dashed border-card-border hover:border-blue-500/50 hover:bg-blue-500/5 text-text-muted hover:text-blue-600 dark:hover:text-cyan-400 rounded-full font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer text-sm sm:text-base"
            >
              <Download className="h-4 w-4 animate-bounce" />
              Resume
            </button>
          )}
        </motion.div>
      </div>

      {/* Parallax bottom overlay block */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
}
export { Hero };
