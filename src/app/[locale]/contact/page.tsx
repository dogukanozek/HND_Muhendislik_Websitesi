import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Container } from '@/components/layout/Container';
import { PageHeader } from '@/components/ui/PageHeader';
import { ContactForm } from '@/features/contact/ContactForm';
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
  const t = await getTranslations({ locale: resolvedLocale, namespace: 'contactPage' });

  return buildPageMetadata({
    locale: resolvedLocale,
    pathname: '/contact',
    title: t('title'),
    description: t('description'),
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolvedLocale = locale as Locale;
  setRequestLocale(resolvedLocale);

  const [t, company] = await Promise.all([
    getTranslations('contactPage'),
    getCompanyInfo(),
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
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <aside className="lg:col-span-4">
              <div className="border border-border-subtle bg-surface-card p-7">
                <h2 className="font-serif text-xl font-medium text-brand-navy">
                  {t('officeHeading')}
                </h2>
                <p className="mt-3 text-xs font-medium tracking-wide text-accent-bronze uppercase">
                  {company.legalName}
                </p>

                <dl className="mt-6 divide-y divide-border-subtle border-t border-border-subtle text-sm">
                  <div className="py-4">
                    <dt className="text-[11px] font-medium tracking-[0.14em] text-text-muted uppercase">
                      {t('addressLabel')}
                    </dt>
                    <dd className="mt-1 leading-relaxed text-brand-navy">{company.address}</dd>
                  </div>
                  <div className="py-4">
                    <dt className="text-[11px] font-medium tracking-[0.14em] text-text-muted uppercase">
                      {t('phoneLabel')}
                    </dt>
                    <dd className="mt-1 text-brand-navy tabular-nums">
                      <a href={`tel:${company.phone.replace(/\s+/g, '')}`} className="hover:text-accent-bronze">
                        {company.phone}
                      </a>
                    </dd>
                  </div>
                  <div className="py-4">
                    <dt className="text-[11px] font-medium tracking-[0.14em] text-text-muted uppercase">
                      {t('emailLabel')}
                    </dt>
                    <dd className="mt-1 text-brand-navy">
                      <a href={`mailto:${company.email}`} className="hover:text-accent-bronze">
                        {company.email}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>

            <div className="lg:col-span-8">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
