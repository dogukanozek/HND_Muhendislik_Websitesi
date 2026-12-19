import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Container } from '@/components/layout/Container';
import { ForeignTradeBand } from '@/components/sections/ForeignTradeBand';
import { PageHeader } from '@/components/ui/PageHeader';
import type { Locale } from '@/i18n/routing';
import { buildPageMetadata } from '@/lib/seo';

interface ProcessStep {
  title: string;
  description: string;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolvedLocale = locale as Locale;
  const t = await getTranslations({ locale: resolvedLocale, namespace: 'foreignTradePage' });

  return buildPageMetadata({
    locale: resolvedLocale,
    pathname: '/foreign-trade',
    title: t('title'),
    description: t('description'),
  });
}

export default async function ForeignTradePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolvedLocale = locale as Locale;
  setRequestLocale(resolvedLocale);

  const t = await getTranslations('foreignTradePage');
  const steps = t.raw('steps') as ProcessStep[];

  return (
    <>
      <PageHeader
        eyebrow={t('eyebrow')}
        title={t('title')}
        description={t('description')}
      />

      <ForeignTradeBand />

      <section className="py-16 md:py-24">
        <Container>
          <h2 className="font-serif text-3xl font-medium text-brand-navy">
            {t('processHeading')}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-px border border-border-subtle bg-border-subtle md:grid-cols-3">
            {steps.map((step, index) => (
              <div key={step.title} className="bg-surface-card p-8">
                <p className="text-xs font-medium tracking-[0.18em] text-accent-bronze tabular-nums">
                  0{index + 1}
                </p>
                <h3 className="mt-4 font-serif text-xl font-medium text-brand-navy">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
