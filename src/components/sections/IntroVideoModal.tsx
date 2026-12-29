'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Pause, Play, RotateCcw, RotateCw, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface IntroVideoModalProps {
  src: string;
  poster: string;
  title: string;
}

const COUNTDOWN_STEP_MS = 650;

export function IntroVideoModal({ src, poster, title }: IntroVideoModalProps) {
  const t = useTranslations('home.introModal');
  const prefersReduced = useReducedMotion();
  const [isOpen, setIsOpen] = useState(true);
  const [countdown, setCountdown] = useState<number>(prefersReduced ? 0 : 3);
  const [isPlaying, setIsPlaying] = useState(!prefersReduced);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const showVideo = countdown <= 0;
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  const seekBy = useCallback((deltaSeconds: number) => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) {
      return;
    }

    const nextTime = Math.min(Math.max(0, video.currentTime + deltaSeconds), video.duration);
    video.currentTime = nextTime;
    setCurrentTime(nextTime);
  }, []);

  const handleScrub = useCallback((value: number) => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) {
      return;
    }

    const nextTime = (value / 100) * video.duration;
    video.currentTime = nextTime;
    setCurrentTime(nextTime);
  }, []);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    if (video.paused) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }, []);

  // Crisp 3 → 2 → 1 countdown before launching the fullscreen video stage
  useEffect(() => {
    if (!isOpen || prefersReduced || countdown <= 0) {
      return;
    }

    const timer = window.setTimeout(() => {
      setCountdown((prev) => prev - 1);
    }, COUNTDOWN_STEP_MS);

    return () => window.clearTimeout(timer);
  }, [isOpen, prefersReduced, countdown]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      } else if (showVideo && event.key === 'ArrowLeft') {
        seekBy(-5);
      } else if (showVideo && event.key === 'ArrowRight') {
        seekBy(5);
      } else if (showVideo && event.key === ' ') {
        event.preventDefault();
        togglePlay();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, showVideo, handleClose, seekBy, togglePlay]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0 : 0.35, ease: 'easeOut' }}
          onClick={handleClose}
          onContextMenu={(event) => event.preventDefault()}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-brand-navy text-surface-base"
        >
          {/* Subtle architectural glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(196,154,108,0.14),transparent_55%),radial-gradient(circle_at_15%_20%,rgba(255,255,255,0.06),transparent_45%)]"
          />

          <button
            type="button"
            onClick={handleClose}
            aria-label={t('closeLabel')}
            className="fixed top-5 right-5 z-60 inline-flex h-11 w-11 items-center justify-center border border-surface-base/20 bg-brand-navy/60 text-surface-base/90 backdrop-blur-xs transition-colors hover:border-accent-bronze hover:text-surface-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-bronze sm:top-7 sm:right-7"
          >
            <X className="h-6 w-6 stroke-[1.6]" aria-hidden="true" />
          </button>

          <AnimatePresence mode="wait">
            {!showVideo ? (
              <motion.div
                key={`count-${countdown}`}
                initial={{ opacity: 0, scale: 0.72 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.2 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex flex-col items-center justify-center text-center"
                onClick={(event) => event.stopPropagation()}
              >
                <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-accent-bronze/50 sm:h-48 sm:w-48">
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full border border-accent-bronze"
                    initial={{ scale: 0.92, opacity: 0.9 }}
                    animate={{ scale: 1.18, opacity: 0 }}
                    transition={{ duration: 0.62, ease: 'easeOut' }}
                  />
                  <span className="font-serif text-7xl font-medium text-surface-base tabular-nums sm:text-8xl">
                    {countdown}
                  </span>
                </div>
                <div className="mt-8">
                  <Image
                    src="/images/brand/hand-logo-light.png"
                    alt="HAND"
                    width={160}
                    height={56}
                    className="h-10 w-auto object-contain opacity-90"
                    priority
                  />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="video-stage"
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: prefersReduced ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                onClick={(event) => event.stopPropagation()}
                className="group relative aspect-video max-h-[90vh] w-[94vw] max-w-[1440px] overflow-hidden rounded-lg border border-surface-base/15 bg-black shadow-2xl"
              >
                <video
                  ref={videoRef}
                  src={src}
                  poster={poster}
                  autoPlay={!prefersReduced}
                  muted
                  playsInline
                  disablePictureInPicture
                  controlsList="nodownload noplaybackrate noremoteplayback"
                  onClick={togglePlay}
                  onEnded={handleClose}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onLoadedMetadata={(event) => {
                    setDuration(event.currentTarget.duration || 0);
                  }}
                  onTimeUpdate={(event) => {
                    const video = event.currentTarget;
                    setCurrentTime(video.currentTime);
                    if (video.duration > 0 && duration !== video.duration) {
                      setDuration(video.duration);
                    }
                  }}
                  className="relative z-[1] h-full w-full cursor-pointer object-cover object-center"
                />

                <div className="absolute inset-x-0 bottom-0 z-10 flex items-center gap-2.5 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-4 py-3.5 sm:gap-3 sm:px-5 sm:py-4">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-base/15 text-surface-base backdrop-blur-xs transition-colors hover:bg-accent-bronze"
                  >
                    {isPlaying ? (
                      <Pause className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Play className="ml-0.5 h-4 w-4" aria-hidden="true" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => seekBy(-5)}
                    aria-label="Rewind 5 seconds"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-surface-base/85 transition-colors hover:bg-surface-base/15 hover:text-surface-base"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => seekBy(5)}
                    aria-label="Forward 5 seconds"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-surface-base/85 transition-colors hover:bg-surface-base/15 hover:text-surface-base"
                  >
                    <RotateCw className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={0.1}
                    value={progress}
                    aria-label="Video progress"
                    onChange={(event) => handleScrub(Number(event.target.value))}
                    className="h-1.5 min-w-[90px] flex-1 cursor-pointer appearance-none rounded-full bg-surface-base/30 accent-accent-bronze"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
