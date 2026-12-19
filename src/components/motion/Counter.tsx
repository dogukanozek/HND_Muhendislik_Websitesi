'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface CounterProps {
  value: number;
  suffix?: string;
  locale: 'tr' | 'en';
  className?: string;
}

export function Counter({ value, suffix = '', locale, className = '' }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(value);
  const intlLocale = locale === 'tr' ? 'tr-TR' : 'en-US';

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReduced) {
      return;
    }

    const counterState = { current: 0 };

    const ctx = gsap.context(() => {
      gsap.to(counterState, {
        current: value,
        duration: 1.4,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 90%',
          once: true,
        },
        onUpdate: () => {
          setDisplayValue(Math.round(counterState.current));
        },
      });
    }, element);

    return () => ctx.revert();
  }, [prefersReduced, value]);

  const renderedValue = prefersReduced ? value : displayValue;

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {new Intl.NumberFormat(intlLocale).format(renderedValue)}
      {suffix}
    </span>
  );
}
