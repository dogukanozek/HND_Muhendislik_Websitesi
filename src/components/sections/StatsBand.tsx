import { useTranslations } from 'next-intl';
import { Container } from '@/components/layout/Container';
import { Counter } from '@/components/motion/Counter';
import type { Locale } from '@/i18n/routing';

interface StatsBandProps {
  locale: Locale;
  experienceYears: number;
  completedProjects: number;
  totalAreaSqm: number;
  countriesServed: number;
}

export function StatsBand({
  locale,
  experienceYears,
  completedProjects,
  totalAreaSqm,
  countriesServed,
}: StatsBandProps) {
  const t = useTranslations('home.stats');

  const items = [
    { label: t('experience'), value: experienceYears, suffix: '+' },
    { label: t('completedProjects'), value: completedProjects, suffix: '+' },
    { label: t('totalArea'), value: totalAreaSqm, suffix: '' },
    { label: t('countries'), value: countriesServed, suffix: '' },
  ];

  return (
    <section
      aria-label="Key indicators"
      className="border-b border-border-subtle bg-surface-card"
    >
      <Container>
        <div className="grid grid-cols-2 divide-border-subtle md:grid-cols-4 md:divide-x">
          {items.map((item, index) => (
            <div
              key={item.label}
              className={`py-10 md:px-8 md:py-12 ${
                index === 0 ? 'md:pl-0' : ''
              } ${index === items.length - 1 ? 'md:pr-0' : ''} ${
                index < 2 ? 'border-b border-border-subtle md:border-b-0' : ''
              } ${index % 2 === 1 ? 'border-l border-border-subtle pl-6 md:border-l-0' : 'pr-6'}`}
            >
              <p className="font-serif text-3xl font-medium text-brand-navy md:text-4xl">
                <Counter value={item.value} suffix={item.suffix} locale={locale} />
              </p>
              <p className="mt-2 text-xs font-medium tracking-[0.12em] text-text-muted uppercase">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
