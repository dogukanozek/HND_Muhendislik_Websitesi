import type { Locale } from '@/i18n/routing';
import type { LocalizedString } from './schemas';

export function pickLocalized(value: LocalizedString, locale: Locale): string {
  return value[locale];
}

export function formatNumber(value: number, locale: Locale): string {
  const intlLocale = locale === 'tr' ? 'tr-TR' : 'en-US';
  return new Intl.NumberFormat(intlLocale).format(value);
}

export function formatArea(areaSqm: number, locale: Locale): string {
  return `${formatNumber(areaSqm, locale)} m²`;
}

export function formatYear(year: number): string {
  return String(year);
}
