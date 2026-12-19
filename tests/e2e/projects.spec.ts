import { expect, test } from '@playwright/test';

test.describe('projects flow', () => {
  test('shows at most four featured projects on homepage and navigates to filtered archive and detail', async ({
    page,
  }) => {
    await page.goto('/tr');

    const featuredSection = page.locator('section', { hasText: 'Seçilmiş mühendislik ve yapı referansları' });
    const featuredCards = featuredSection.locator('article');
    await expect(featuredCards).toHaveCount(4);

    await page.goto('/tr/projeler');
    await expect(page.locator('article')).toHaveCount(5);

    await page.getByRole('tab', { name: 'Dış Ticaret' }).click();
    await expect(page.locator('article')).toHaveCount(1);

    await page.getByRole('tab', { name: 'Tümü' }).click();
    await page
      .getByRole('heading', { name: 'Marmara Lojistik Dağıtım Merkezi' })
      .getByRole('link')
      .click();
    await expect(page).toHaveURL(/\/tr\/projeler\/marmara-logistics-hub$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Marmara Lojistik Dağıtım Merkezi');
  });

  test('returns 404 for unknown project slug', async ({ page }) => {
    const response = await page.goto('/tr/projeler/does-not-exist');
    expect(response?.status()).toBe(404);
  });
});
