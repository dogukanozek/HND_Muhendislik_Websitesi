import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Container } from '@/components/layout/Container';
import { PageHeader } from '@/components/ui/PageHeader';
import type { Locale } from '@/i18n/routing';
import { getServices } from '@/lib/content';
import { pickLocalized } from '@/lib/format';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolvedLocale = locale as Locale;
  const t = await getTranslations({ locale: resolvedLocale, namespace: 'servicesPage' });

  return buildPageMetadata({
    locale: resolvedLocale,
    pathname: '/services',
    title: t('title'),
    description: t('description'),
  });
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolvedLocale = locale as Locale;
  setRequestLocale(resolvedLocale);

  const [t, services] = await Promise.all([
    getTranslations('servicesPage'),
    getServices(),
  ]);

  return (
    <>
      <PageHeader
        eyebrow={t('eyebrow')}
        title={t('title')}
        description={t('description')}
      />

      <section className="py-16 md:py-24">
        <Container>
          <div className="divide-y divide-border-subtle border-y border-border-subtle">
            {services.map((service, index) => (
              <article
                key={service.id}
                className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12"
              >
                <div className="lg:col-span-5">
                  <p className="text-xs font-medium tracking-[0.18em] text-accent-bronze tabular-nums">
                    0{index + 1}
                  </p>
                  <h2 className="mt-3 font-serif text-3xl font-medium text-brand-navy">
                    {pickLocalized(service.title, resolvedLocale)}
                  </h2>
                </div>

                <div className="lg:col-span-7">
                  <p className="text-base leading-relaxed text-text-muted">
                    {pickLocalized(service.summary, resolvedLocale)}
                  </p>
                  <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {service.capabilities.map((capability) => (
                      <li
                        key={capability.en}
                        className="flex items-start gap-2.5 border border-border-subtle bg-surface-card p-4 text-sm text-brand-navy"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 bg-accent-bronze"
                        />
                        <span>{pickLocalized(capability, resolvedLocale)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
