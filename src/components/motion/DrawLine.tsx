'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface DrawLineProps {
  className?: string;
  colorClassName?: string;
}

export function DrawLine({
  className = '',
  colorClassName = 'bg-accent-bronze',
}: DrawLineProps) {
  const lineRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const element = lineRef.current;
    if (!element || prefersReduced) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        element,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 90%',
            once: true,
          },
        },
      );
    }, element);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <div
      ref={lineRef}
      aria-hidden="true"
      className={`h-px origin-left ${colorClassName} ${className}`}
    />
  );
}
