'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { Container } from '@/components/layout/Container';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { Link } from '@/i18n/navigation';

const HERO_IMAGES = [
  '/images/media/cascade-boiler-room-1.webp',
  '/images/media/industrial-twin-boilers.webp',
  '/images/media/cascade-boiler-room-2.webp',
] as const;

const SLIDE_INTERVAL_MS = 7000;

interface HeroSlideText {
  eyebrow: string;
  heading: string;
  summary: string;
}

export function Hero() {
  const t = useTranslations('home.hero');
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = t.raw('slides') as HeroSlideText[];
  const totalSlides = Math.min(slides.length, HERO_IMAGES.length);
  const currentSlide = slides[activeIndex] ?? slides[0];
  const currentImage = HERO_IMAGES[activeIndex] ?? HERO_IMAGES[0];

  useEffect(() => {
    if (prefersReduced || totalSlides <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [prefersReduced, totalSlides]);

  const handlePrevious = () => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  };

  const formattedIndex = String(activeIndex + 1).padStart(2, '0');
  const formattedTotal = String(totalSlides).padStart(2, '0');

  return (
    <section
      aria-label={currentSlide?.eyebrow}
      className="relative isolate flex min-h-[78vh] w-full items-center overflow-hidden bg-brand-navy text-surface-base"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentImage}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0.45, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          transition={
            prefersReduced
              ? { duration: 0 }
              : {
                  opacity: { duration: 0.9, ease: 'easeOut' },
                  scale: { duration: 6, ease: 'easeOut' },
                }
          }
          className="absolute inset-0 -z-20"
        >
          <Image
            src={currentImage}
            alt={currentSlide?.heading ?? ''}
            fill
            priority={activeIndex === 0}
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-navy/92 via-brand-navy/74 to-brand-navy/42"
      />

      <Container className="py-24 md:py-32">
        <div className="max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
              transition={prefersReduced ? { duration: 0 } : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-xs font-medium tracking-[0.22em] text-accent-bronze uppercase">
                {currentSlide?.eyebrow}
              </p>
              <h1 className="mt-5 font-serif text-4xl leading-[1.12] font-medium tracking-tight text-surface-base sm:text-5xl lg:text-[3.5rem]">
                {currentSlide?.heading}
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-surface-base/82 md:text-lg">
                {currentSlide?.summary}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/projects"
              className="border border-surface-base bg-surface-base px-6 py-3 text-xs font-semibold tracking-wider text-brand-navy uppercase transition-colors hover:bg-transparent hover:text-surface-base"
            >
              {t('primaryCta')}
            </Link>
            <Link
              href="/corporate"
              className="border border-surface-base/45 px-6 py-3 text-xs font-semibold tracking-wider text-surface-base uppercase transition-colors hover:border-surface-base"
            >
              {t('secondaryCta')}
            </Link>
          </div>
        </div>

        <div className="mt-16 flex items-center justify-between border-t border-surface-base/20 pt-6">
          <div className="flex items-center gap-4">
            <span className="font-sans text-sm font-medium tracking-[0.16em] text-surface-base tabular-nums">
              {formattedIndex}
            </span>
            <span className="h-px w-10 bg-accent-bronze" aria-hidden="true" />
            <span className="font-sans text-sm tracking-[0.16em] text-surface-base/55 tabular-nums">
              {formattedTotal}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrevious}
              aria-label={t('previousSlide')}
              className="inline-flex h-10 w-10 items-center justify-center border border-surface-base/30 text-surface-base transition-colors hover:border-surface-base hover:bg-surface-base/10"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={t('nextSlide')}
              className="inline-flex h-10 w-10 items-center justify-center border border-surface-base/30 text-surface-base transition-colors hover:border-surface-base hover:bg-surface-base/10"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
