'use client';

import React, { useRef, MouseEvent } from 'react';

interface MouseGlowProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export function MouseGlow({ children, className = '', ...props }: MouseGlowProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`mouse-glow-card glass-panel ${className}`}
      {...props}
    >
      {/* Decorative inner glow boundary */}
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] border border-transparent [background:linear-gradient(to_bottom,rgba(255,255,255,0.05),rgba(255,255,255,0.01))_border-box] [mask:linear-gradient(#fff_0_0)_padding-box,_linear-gradient(#fff_0_0)] [mask-composite:exclude]" />
      
      {/* Content wrapper */}
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </div>
  );
}
export default MouseGlow;
