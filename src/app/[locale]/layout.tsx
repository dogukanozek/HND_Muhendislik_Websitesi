import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { Inter, Source_Serif_4 } from 'next/font/google';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { SampleBanner } from '@/components/layout/SampleBanner';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import { routing, type Locale } from '@/i18n/routing';
import { getCompanyInfo, hasSampleContent } from '@/lib/content';
import { buildOrganizationJsonLd } from '@/lib/seo';
import '@/app/globals.css';

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-inter',
  display: 'swap',
});

const sourceSerif4 = Source_Serif_4({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-source-serif-4',
  display: 'swap',
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale: Locale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;
  const t = await getTranslations({ locale: resolvedLocale, namespace: 'metadata' });

  return {
    title: {
      default: t('title'),
      template: `%s | ${t('title')}`,
    },
    description: t('description'),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const [messages, tCommon, company, showSampleBanner] = await Promise.all([
    getMessages(),
    getTranslations('common'),
    getCompanyInfo(),
    hasSampleContent(),
  ]);

  const organizationJsonLd = buildOrganizationJsonLd(company);

  return (
    <html lang={locale} className={`${inter.variable} ${sourceSerif4.variable}`}>
      <body className="flex min-h-screen flex-col bg-surface-base text-text-primary">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <NextIntlClientProvider messages={messages}>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-brand-navy focus:px-4 focus:py-2 focus:text-xs focus:text-surface-base"
          >
            {tCommon('skipToContent')}
          </a>
          <SampleBanner visible={showSampleBanner} label={tCommon('sampleBanner')} />
          <Header locale={locale} />
          <SmoothScroll>
            <main id="main-content" className="flex-1">
              {children}
            </main>
          </SmoothScroll>
          <Footer company={company} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
