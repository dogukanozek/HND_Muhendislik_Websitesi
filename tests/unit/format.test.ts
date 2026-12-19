import { describe, expect, it } from 'vitest';
import { formatArea, formatNumber, formatYear, pickLocalized } from '@/lib/format';

describe('format helpers', () => {
  it('picks localized strings for tr and en', () => {
    const text = { tr: 'Kurumsal', en: 'Corporate' };
    expect(pickLocalized(text, 'tr')).toBe('Kurumsal');
    expect(pickLocalized(text, 'en')).toBe('Corporate');
  });

  it('formats numbers according to locale conventions', () => {
    expect(formatNumber(28500, 'tr')).toBe('28.500');
    expect(formatNumber(28500, 'en')).toBe('28,500');
  });

  it('formats area values with square meter unit', () => {
    expect(formatArea(12800, 'tr')).toBe('12.800 m²');
    expect(formatArea(12800, 'en')).toBe('12,800 m²');
  });

  it('formats year as plain string', () => {
    expect(formatYear(2025)).toBe('2025');
  });
});
