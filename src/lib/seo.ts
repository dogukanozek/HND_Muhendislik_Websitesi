import type { Metadata } from 'next';
import { LOCALES, routing, type AppPathname, type Locale } from '@/i18n/routing';
import { getSiteUrl } from './env';
import type { CompanyInfo } from './schemas';

export function buildAbsoluteUrl(path: string, baseUrl: string = getSiteUrl()): string {
  const normalizedBase = baseUrl.replace(/\/+$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${normalizedBase}${normalizedPath}`;
}

export function resolveLocalizedPath(
  locale: Locale,
  pathname: AppPathname,
  params?: Record<string, string>,
): string {
  const entry = routing.pathnames[pathname];
  let localized: string = typeof entry === 'string' ? entry : entry[locale];

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      localized = localized.replace(`[${key}]`, encodeURIComponent(value));
    }
  }

  return localized === '/' ? `/${locale}` : `/${locale}${localized}`;
}

export function buildHreflangAlternates(
  pathname: AppPathname,
  params?: Record<string, string>,
  baseUrl: string = getSiteUrl(),
): Record<string, string> {
  const alternates: Record<string, string> = {};

  for (const locale of LOCALES) {
    alternates[locale] = buildAbsoluteUrl(resolveLocalizedPath(locale, pathname, params), baseUrl);
  }

  return alternates;
}

interface BuildPageMetadataInput {
  locale: Locale;
  pathname: AppPathname;
  title: string;
  description: string;
  params?: Record<string, string>;
  baseUrl?: string;
}

export function buildPageMetadata({
  locale,
  pathname,
  title,
  description,
  params,
  baseUrl = getSiteUrl(),
}: BuildPageMetadataInput): Metadata {
  const languages = buildHreflangAlternates(pathname, params, baseUrl);
  const canonical = languages[locale];

  return {
    title,
    description,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      locale: locale === 'tr' ? 'tr_TR' : 'en_US',
      type: 'website',
    },
  };
}

export function buildOrganizationJsonLd(company: CompanyInfo, baseUrl: string = getSiteUrl()) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: company.legalName,
    url: baseUrl.replace(/\/+$/, ''),
    email: company.email,
    telephone: company.phone,
    foundingDate: String(company.foundedYear),
    address: {
      '@type': 'PostalAddress',
      streetAddress: company.address,
      addressLocality: company.city,
      addressCountry: 'TR',
    },
  };
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function buildBreadcrumbJsonLd(items: readonly BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
