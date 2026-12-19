import type { MetadataRoute } from 'next';
import { LOCALES, type AppPathname } from '@/i18n/routing';
import { getProjects } from '@/lib/content';
import { getSiteUrl } from '@/lib/env';
import { buildAbsoluteUrl, buildHreflangAlternates, resolveLocalizedPath } from '@/lib/seo';

const STATIC_ROUTES: readonly AppPathname[] = [
  '/',
  '/corporate',
  '/services',
  '/foreign-trade',
  '/projects',
  '/contact',
  '/legal',
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();
  const projects = await getProjects();
  const lastModified = new Date();

  const entries: MetadataRoute.Sitemap = [];

  for (const pathname of STATIC_ROUTES) {
    const languages = buildHreflangAlternates(pathname, undefined, baseUrl);
    for (const locale of LOCALES) {
      entries.push({
        url: buildAbsoluteUrl(resolveLocalizedPath(locale, pathname), baseUrl),
        lastModified,
        changeFrequency: pathname === '/' ? 'weekly' : 'monthly',
        priority: pathname === '/' ? 1 : 0.8,
        alternates: { languages },
      });
    }
  }

  for (const project of projects) {
    const params = { slug: project.slug };
    const languages = buildHreflangAlternates('/projects/[slug]', params, baseUrl);
    for (const locale of LOCALES) {
      entries.push({
        url: buildAbsoluteUrl(resolveLocalizedPath(locale, '/projects/[slug]', params), baseUrl),
        lastModified,
        changeFrequency: 'monthly',
        priority: 0.7,
        alternates: { languages },
      });
    }
  }

  return entries;
}
