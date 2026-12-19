import { describe, expect, it } from 'vitest';
import { getCompanyInfo } from '@/lib/content';
import {
  buildAbsoluteUrl,
  buildBreadcrumbJsonLd,
  buildHreflangAlternates,
  buildOrganizationJsonLd,
} from '@/lib/seo';

describe('seo helpers', () => {
  it('builds absolute URLs without duplicate slashes', () => {
    expect(buildAbsoluteUrl('/tr/projeler', 'https://hand.example.com/')).toBe(
      'https://hand.example.com/tr/projeler',
    );
    expect(buildAbsoluteUrl('en/projects', 'https://hand.example.com')).toBe(
      'https://hand.example.com/en/projects',
    );
  });

  it('builds localized hreflang alternates for static and dynamic routes', () => {
    expect(buildHreflangAlternates('/projects', undefined, 'https://hand.example.com')).toEqual({
      tr: 'https://hand.example.com/tr/projeler',
      en: 'https://hand.example.com/en/projects',
    });

    expect(
      buildHreflangAlternates(
        '/projects/[slug]',
        { slug: 'marmara-logistics-hub' },
        'https://hand.example.com',
      ),
    ).toEqual({
      tr: 'https://hand.example.com/tr/projeler/marmara-logistics-hub',
      en: 'https://hand.example.com/en/projects/marmara-logistics-hub',
    });
  });

  it('builds valid Organization JSON-LD metadata', async () => {
    const company = await getCompanyInfo({ NODE_ENV: 'test', STRICT_NO_SAMPLE: 'false' });
    const jsonLd = buildOrganizationJsonLd(company, 'https://hand.example.com');

    expect(jsonLd['@context']).toBe('https://schema.org');
    expect(jsonLd['@type']).toBe('Organization');
    expect(jsonLd.name).toBe(company.legalName);
    expect(jsonLd.address.addressCountry).toBe('TR');
  });

  it('builds valid BreadcrumbList JSON-LD metadata', () => {
    const breadcrumb = buildBreadcrumbJsonLd([
      { name: 'Home', url: 'https://hand.example.com/en' },
      { name: 'Projects', url: 'https://hand.example.com/en/projects' },
    ]);

    expect(breadcrumb['@context']).toBe('https://schema.org');
    expect(breadcrumb['@type']).toBe('BreadcrumbList');
    expect(breadcrumb.itemListElement).toHaveLength(2);
    expect(breadcrumb.itemListElement[0]!.position).toBe(1);
    expect(breadcrumb.itemListElement[1]!.position).toBe(2);
  });
});
