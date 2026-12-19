import { expect, test } from '@playwright/test';

test.describe('i18n and navigation', () => {
  test('switches between /tr and /en and exposes hreflang links', async ({ page, isMobile }) => {
    await page.goto('/tr');
    await expect(page).toHaveURL(/\/tr$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'tr');

    const enAlternate = page.locator('link[rel="alternate"][hreflang="en"]');
    await expect(enAlternate).toHaveAttribute('href', /\/en$/);

    if (isMobile) {
      await page.getByRole('button', { name: 'Menüyü aç' }).click();
      await page.getByRole('link', { name: 'EN', exact: true }).click();
      await expect(page).toHaveURL(/\/en$/);
      await expect(page.locator('html')).toHaveAttribute('lang', 'en');

      await page.getByRole('button', { name: 'Open menu' }).click();
      await page
        .getByRole('navigation', { name: 'Mobile navigation' })
        .getByRole('link', { name: 'Projects' })
        .click();
      await expect(page).toHaveURL(/\/en\/projects$/);

      await page.getByRole('button', { name: 'Open menu' }).click();
      await page.getByRole('link', { name: 'TR', exact: true }).click();
      await expect(page).toHaveURL(/\/tr\/projeler$/);
      return;
    }

    await page.getByRole('link', { name: 'EN', exact: true }).click();
    await expect(page).toHaveURL(/\/en$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');

    await page
      .getByRole('navigation', { name: 'Main navigation' })
      .getByRole('link', { name: 'Projects' })
      .click();
    await expect(page).toHaveURL(/\/en\/projects$/);

    await page.getByRole('link', { name: 'TR', exact: true }).click();
    await expect(page).toHaveURL(/\/tr\/projeler$/);
  });
});
