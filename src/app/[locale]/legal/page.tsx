import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Container } from '@/components/layout/Container';
import { PageHeader } from '@/components/ui/PageHeader';
import type { Locale } from '@/i18n/routing';
import { getCompanyInfo } from '@/lib/content';
import { buildPageMetadata } from '@/lib/seo';

interface LegalSection {
  heading: string;
  body: string;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolvedLocale = locale as Locale;
  const t = await getTranslations({ locale: resolvedLocale, namespace: 'legalPage' });

  return buildPageMetadata({
    locale: resolvedLocale,
    pathname: '/legal',
    title: t('title'),
    description: t('description'),
  });
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolvedLocale = locale as Locale;
  setRequestLocale(resolvedLocale);

  const [tLegal, tCorp, company] = await Promise.all([
    getTranslations('legalPage'),
    getTranslations('corporate'),
    getCompanyInfo(),
  ]);

  const sections = tLegal.raw('sections') as LegalSection[];

  return (
    <>
      <PageHeader
        eyebrow={tLegal('eyebrow')}
        title={tLegal('title')}
        description={tLegal('description')}
      />

      <section className="py-16 md:py-24">
        <Container className="max-w-4xl">
          <div className="space-y-10">
            {sections.map((section) => (
              <article key={section.heading} className="border-b border-border-subtle pb-8">
                <h2 className="font-serif text-2xl font-medium text-brand-navy">
                  {section.heading}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-text-muted">{section.body}</p>
              </article>
            ))}
          </div>

          <div className="mt-12 border border-border-subtle bg-surface-card p-8">
            <h2 className="font-serif text-xl font-medium text-brand-navy">
              {tCorp('identityHeading')}
            </h2>
            <dl className="mt-5 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-[11px] font-medium tracking-[0.14em] text-text-muted uppercase">
                  {tCorp('legalNameLabel')}
                </dt>
                <dd className="mt-1 font-medium text-brand-navy">{company.legalName}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium tracking-[0.14em] text-text-muted uppercase">
                  {tCorp('addressLabel')}
                </dt>
                <dd className="mt-1 text-brand-navy">{company.address}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium tracking-[0.14em] text-text-muted uppercase">
                  {tCorp('taxOfficeLabel')}
                </dt>
                <dd className="mt-1 text-brand-navy">{company.taxOffice}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium tracking-[0.14em] text-text-muted uppercase">
                  {tCorp('taxNumberLabel')}
                </dt>
                <dd className="mt-1 text-brand-navy tabular-nums">{company.taxNumber}</dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>
    </>
  );
}
