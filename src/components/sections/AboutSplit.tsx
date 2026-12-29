import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Container } from '@/components/layout/Container';
import { DrawLine } from '@/components/motion/DrawLine';
import { Reveal } from '@/components/motion/Reveal';
import { Link } from '@/i18n/navigation';

interface Principle {
  title: string;
  description: string;
}

export function AboutSplit() {
  const t = useTranslations('home.about');
  const principles = t.raw('principles') as Principle[];

  return (
    <section className="border-b border-border-subtle bg-surface-base py-20 md:py-28">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[3/4] w-full overflow-hidden border border-border-subtle bg-brand-navy-soft">
              <Image
                src="/images/media/manifold-cabinet-vertical.webp"
                alt={t('heading')}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.2em] text-accent-bronze uppercase">
              {t('eyebrow')}
            </p>
            <h2 className="mt-4 max-w-xl font-serif text-3xl leading-tight font-medium text-brand-navy md:text-4xl">
              {t('heading')}
            </h2>
            <DrawLine className="mt-6 w-20" />
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-muted">
              {t('body')}
            </p>

            <div className="mt-10 divide-y divide-border-subtle border-y border-border-subtle">
              {principles.map((principle, index) => (
                <div
                  key={principle.title}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline"
                >
                  <p className="text-xs font-medium tracking-[0.14em] text-accent-bronze tabular-nums sm:col-span-1">
                    0{index + 1}
                  </p>
                  <h3 className="font-sans text-sm font-semibold text-brand-navy sm:col-span-4">
                    {principle.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-text-muted sm:col-span-7">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>

            <Link
              href="/corporate"
              className="mt-8 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-brand-navy uppercase transition-colors hover:text-accent-bronze"
            >
              <span>{t('cta')}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
