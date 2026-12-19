import { describe, expect, it } from 'vitest';
import {
  companyInfoSchema,
  contactFormSchema,
  MAX_SUMMARY_LENGTH,
  MAX_TITLE_LENGTH,
  projectSchema,
} from '@/lib/schemas';

const validCompany = {
  legalName: 'HAND İNŞ. MÜHENDİSLİK DIŞ TİC.LTD.ŞTİ',
  shortName: 'HAND İnşaat Mühendislik',
  address: 'NAMIK KEMAL MAH. 121.SOK NO:20/1 ESENYURT İSTANBUL',
  city: 'İSTANBUL',
  taxOffice: 'AVCILAR',
  taxNumber: '4570667922',
  phone: '+90 212 555 01 40',
  phoneIsSample: true,
  email: 'iletisim@ornek-handinsaat.com.tr',
  emailIsSample: true,
  foundedYear: 2014,
  foundedYearIsSample: true,
  showTaxInfoInFooter: false,
  isSample: true,
};

const validProject = {
  id: 'prj-1',
  slug: 'sample-industrial-hub',
  title: { tr: 'Örnek Endüstriyel Tesis', en: 'Sample Industrial Hub' },
  summary: { tr: 'Kısa özet metni.', en: 'Short summary text.' },
  description: { tr: 'Detaylı açıklama.', en: 'Detailed description.' },
  category: 'industrial' as const,
  location: { tr: 'İstanbul', en: 'Istanbul' },
  year: 2025,
  areaSqm: 12000,
  client: { tr: 'Örnek Müşteri', en: 'Sample Client' },
  coverImage: '/images/sample/project-logistics-hub.webp',
  gallery: ['/images/sample/project-logistics-hub.webp'],
  featured: true,
  isSample: true,
};

describe('schemas', () => {
  it('validates a correct company record and rejects invalid VKN', () => {
    expect(companyInfoSchema.safeParse(validCompany).success).toBe(true);
    expect(companyInfoSchema.safeParse({ ...validCompany, taxNumber: '12345' }).success).toBe(false);
    expect(companyInfoSchema.safeParse({ ...validCompany, taxNumber: '457066792A' }).success).toBe(false);
  });

  it('validates a correct project record', () => {
    expect(projectSchema.safeParse(validProject).success).toBe(true);
  });

  it('rejects non-ASCII or uppercase slugs', () => {
    expect(projectSchema.safeParse({ ...validProject, slug: 'Invalid-Slug' }).success).toBe(false);
    expect(projectSchema.safeParse({ ...validProject, slug: 'istanbul-tesisi-ş' }).success).toBe(false);
  });

  it('enforces title and summary maximum character limits', () => {
    const longTitle = 'A'.repeat(MAX_TITLE_LENGTH + 1);
    const longSummary = 'B'.repeat(MAX_SUMMARY_LENGTH + 1);

    expect(
      projectSchema.safeParse({
        ...validProject,
        title: { tr: longTitle, en: 'Valid' },
      }).success,
    ).toBe(false);

    expect(
      projectSchema.safeParse({
        ...validProject,
        summary: { tr: 'Valid', en: longSummary },
      }).success,
    ).toBe(false);
  });

  it('enforces lowercase ASCII image paths with supported extensions', () => {
    expect(
      projectSchema.safeParse({
        ...validProject,
        coverImage: '/images/sample/Hero Image.webp',
      }).success,
    ).toBe(false);

    expect(
      projectSchema.safeParse({
        ...validProject,
        coverImage: '/images/sample/hero-industrial.gif',
      }).success,
    ).toBe(false);
  });

  it('validates contact form payload and requires explicit consent', () => {
    const validPayload = {
      name: 'Ada Yilmaz',
      company: 'Example Corp',
      email: 'ada@example.com',
      phone: '+90 532 000 00 00',
      subject: 'Proposal Request',
      message: 'We would like to request an engineering proposal.',
      consent: true as const,
    };

    expect(contactFormSchema.safeParse(validPayload).success).toBe(true);
    expect(contactFormSchema.safeParse({ ...validPayload, consent: false }).success).toBe(false);
    expect(contactFormSchema.safeParse({ ...validPayload, email: 'not-an-email' }).success).toBe(
      false,
    );
  });
});
