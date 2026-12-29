'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, RotateCw, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface IntroVideoModalProps {
  src: string;
  poster: string;
  title: string;
}

export function IntroVideoModal({ src, poster, title }: IntroVideoModalProps) {
  const t = useTranslations('home.introModal');
  const prefersReduced = useReducedMotion();
  const [isOpen, setIsOpen] = useState(true);
  const [isPlaying, setIsPlaying] = useState(!prefersReduced);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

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

  const handleClose = useCallback(() => {
    setIsOpen(false);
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

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      } else if (event.key === 'ArrowLeft') {
        seekBy(-5);
      } else if (event.key === 'ArrowRight') {
        seekBy(5);
      } else if (event.key === ' ') {
        event.preventDefault();
        togglePlay();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, handleClose, seekBy, togglePlay]);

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
          transition={{ duration: prefersReduced ? 0 : 0.25, ease: 'easeOut' }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#121216]/90 p-4 backdrop-blur-xs sm:p-8"
        >
          <button
            type="button"
            onClick={handleClose}
            aria-label={t('closeLabel')}
            className="fixed top-5 right-5 z-60 inline-flex h-11 w-11 items-center justify-center text-surface-base/90 transition-colors hover:bg-surface-base/10 hover:text-surface-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-bronze sm:top-7 sm:right-7"
          >
            <X className="h-7 w-7 stroke-[1.6]" aria-hidden="true" />
          </button>

          <motion.div
            initial={prefersReduced ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: prefersReduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            onContextMenu={(event) => event.preventDefault()}
            className="group relative aspect-video w-full max-w-4xl overflow-hidden rounded-lg border border-surface-base/15 bg-black shadow-2xl"
          >
            {/* Ambient blurred backdrop so portrait source fills the 16:9 frame cleanly */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 scale-110 bg-cover bg-center opacity-45 blur-2xl"
              style={{ backgroundImage: `url(${poster})` }}
            />

            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 bg-gradient-to-b from-black/75 via-black/35 to-transparent px-5 py-4">
              <p className="truncate font-serif text-base font-medium text-surface-base sm:text-lg">
                {title}
              </p>
            </div>

            <video
              ref={videoRef}
              src={src}
              poster={poster}
              autoPlay={!prefersReduced}
              muted
              loop
              playsInline
              disablePictureInPicture
              controlsList="nodownload noplaybackrate noremoteplayback"
              onClick={togglePlay}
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
              className="relative z-[1] h-full w-full cursor-pointer object-contain"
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
                className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-surface-base/30 accent-accent-bronze"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
