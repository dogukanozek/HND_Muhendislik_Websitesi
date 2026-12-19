import { expect, test } from '@playwright/test';

test.describe('accessibility and responsiveness', () => {
  test('has no horizontal overflow and single h1 heading', async ({ page }) => {
    await page.goto('/tr');

    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    expect(overflow).toBe(false);

    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  });

  test('renders safely under prefers-reduced-motion: reduce', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/tr');

    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Projeleri İncele' })).toBeVisible();
  });
});
