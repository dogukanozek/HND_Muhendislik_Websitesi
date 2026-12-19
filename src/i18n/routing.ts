import { defineRouting } from 'next-intl/routing';

export const LOCALES = ['tr', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

export const routing = defineRouting({
  locales: LOCALES,
  defaultLocale: 'tr',
  localePrefix: 'always',
  pathnames: {
    '/': '/',
    '/corporate': {
      tr: '/kurumsal',
      en: '/corporate',
    },
    '/services': {
      tr: '/faaliyet-alanlari',
      en: '/services',
    },
    '/foreign-trade': {
      tr: '/dis-ticaret',
      en: '/foreign-trade',
    },
    '/projects': {
      tr: '/projeler',
      en: '/projects',
    },
    '/projects/[slug]': {
      tr: '/projeler/[slug]',
      en: '/projects/[slug]',
    },
    '/contact': {
      tr: '/iletisim',
      en: '/contact',
    },
    '/legal': {
      tr: '/kvkk',
      en: '/privacy',
    },
  },
});

export type AppPathname = keyof typeof routing.pathnames;
