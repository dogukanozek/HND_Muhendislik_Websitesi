'use client';

import { useState } from 'react';
import { Play, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Container } from '@/components/layout/Container';
import { DrawLine } from '@/components/motion/DrawLine';
import { Reveal } from '@/components/motion/Reveal';
import type { FieldVideoItem } from '@/lib/schemas';
import type { Locale } from '@/i18n/routing';
import { pickLocalized } from '@/lib/format';

interface FieldReelsProps {
  locale: Locale;
  videos: FieldVideoItem[];
}

export function FieldReels({ locale, videos }: FieldReelsProps) {
  const t = useTranslations('home.fieldReels');
  const [activeVideo, setActiveVideo] = useState<FieldVideoItem | null>(null);

  return (
    <section className="border-b border-border-subtle bg-surface-base py-20 md:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <p className="text-xs font-medium tracking-[0.2em] text-accent-bronze uppercase">
              {t('eyebrow')}
            </p>
            <h2 className="mt-4 max-w-2xl font-serif text-3xl leading-tight font-medium text-brand-navy md:text-4xl">
              {t('heading')}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-muted md:text-base">
              {t('summary')}
            </p>
          </Reveal>
        </div>

        <DrawLine className="mt-8 w-full" colorClassName="bg-border-subtle" />

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {videos.map((video, index) => {
            const title = pickLocalized(video.title, locale);
            const category = pickLocalized(video.category, locale);

            return (
              <Reveal key={video.id} delay={index * 0.05}>
                <button
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  aria-label={`${t('playLabel')}: ${title}`}
                  className="group flex h-full w-full flex-col overflow-hidden border border-border-subtle bg-surface-card text-left transition-colors hover:border-accent-bronze/60"
                >
                  <div className="relative aspect-[9/16] w-full overflow-hidden bg-brand-navy">
                    <video
                      src={video.src}
                      poster={video.poster}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      onMouseEnter={(event) => {
                        const playPromise = event.currentTarget.play();
                        if (playPromise && typeof playPromise.catch === 'function') {
                          playPromise.catch(() => {});
                        }
                      }}
                      onMouseLeave={(event) => {
                        event.currentTarget.pause();
                      }}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-transparent to-brand-navy/20"
                    />

                    <span className="absolute top-3 left-3 border border-surface-base/30 bg-brand-navy/70 px-2.5 py-1 text-[10px] font-medium tracking-[0.16em] text-surface-base uppercase backdrop-blur-xs">
                      {category}
                    </span>

                    <span className="absolute right-3 bottom-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-surface-base/50 bg-brand-navy/75 text-surface-base transition-colors group-hover:border-accent-bronze group-hover:bg-accent-bronze">
                      <Play className="ml-0.5 h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="font-serif text-base leading-snug font-medium text-brand-navy">
                      {title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-text-muted">
                      {pickLocalized(video.caption, locale)}
                    </p>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </Container>

      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={pickLocalized(activeVideo.title, locale)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-navy/90 p-4 backdrop-blur-xs"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative flex w-full max-w-sm flex-col overflow-hidden border border-surface-base/20 bg-brand-navy text-surface-base shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveVideo(null)}
              aria-label={t('closeLabel')}
              className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center border border-surface-base/30 bg-brand-navy/80 text-surface-base transition-colors hover:border-surface-base"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="aspect-[9/16] max-h-[75vh] w-full bg-black">
              <video
                src={activeVideo.src}
                poster={activeVideo.poster}
                controls
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full object-contain"
              />
            </div>

            <div className="p-5">
              <p className="text-[10px] font-medium tracking-[0.18em] text-accent-bronze uppercase">
                {pickLocalized(activeVideo.category, locale)}
              </p>
              <h3 className="mt-1 font-serif text-lg font-medium text-surface-base">
                {pickLocalized(activeVideo.title, locale)}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-surface-base/75">
                {pickLocalized(activeVideo.caption, locale)}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
