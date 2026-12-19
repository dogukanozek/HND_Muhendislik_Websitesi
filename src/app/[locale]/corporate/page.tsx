import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Container } from '@/components/layout/Container';
import { AboutSplit } from '@/components/sections/AboutSplit';
import { PageHeader } from '@/components/ui/PageHeader';
import type { Locale } from '@/i18n/routing';
import { getCompanyInfo } from '@/lib/content';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolvedLocale = locale as Locale;
  const t = await getTranslations({ locale: resolvedLocale, namespace: 'corporate' });

  return buildPageMetadata({
    locale: resolvedLocale,
    pathname: '/corporate',
    title: t('title'),
    description: t('description'),
  });
}

export default async function CorporatePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolvedLocale = locale as Locale;
  setRequestLocale(resolvedLocale);

  const [t, company] = await Promise.all([
    getTranslations('corporate'),
    getCompanyInfo(),
  ]);

  const identityRows = [
    { label: t('legalNameLabel'), value: company.legalName },
    { label: t('addressLabel'), value: company.address },
    { label: t('cityLabel'), value: company.city },
    { label: t('foundedLabel'), value: String(company.foundedYear) },
    { label: t('taxOfficeLabel'), value: company.taxOffice },
    { label: t('taxNumberLabel'), value: company.taxNumber },
  ];

  return (
    <>
      <PageHeader
        eyebrow={t('eyebrow')}
        title={t('title')}
        description={t('description')}
      />

      <AboutSplit />

      <section className="py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-serif text-3xl font-medium text-brand-navy">
                {t('overviewHeading')}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-text-muted">
                {t('overviewBody')}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-border-subtle bg-surface-card p-8">
                <h2 className="font-serif text-2xl font-medium text-brand-navy">
                  {t('identityHeading')}
                </h2>
                <dl className="mt-6 divide-y divide-border-subtle border-t border-border-subtle">
                  {identityRows.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4"
                    >
                      <dt className="text-xs font-medium tracking-[0.12em] text-text-muted uppercase">
                        {row.label}
                      </dt>
                      <dd className="text-sm font-medium text-brand-navy tabular-nums sm:col-span-2">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
