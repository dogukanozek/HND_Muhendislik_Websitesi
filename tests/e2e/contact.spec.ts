import { expect, test } from '@playwright/test';

test.describe('contact form', () => {
  test('validates required fields and submits with mocked API response', async ({ page }) => {
    await page.route('**/api/contact', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ ok: true, previewMode: true }),
      });
    });

    await page.goto('/tr/iletisim');

    await page.getByRole('button', { name: 'Talebi Gönder' }).click();
    await expect(page.getByText('Lütfen en az 2 karakterlik ad soyad girin.')).toBeVisible();

    await page.getByLabel(/Ad Soyad/i).fill('Deniz Kaya');
    await page.getByLabel(/Kurumsal E-posta/i).fill('deniz@example.com');
    await page.getByLabel(/Konu/i).fill('Teklif Talebi');
    await page.getByLabel(/Mesajınız/i).fill('Endüstriyel depo projesi için teklif almak istiyoruz.');
    await page.getByRole('checkbox').check();

    await page.getByRole('button', { name: 'Talebi Gönder' }).click();
    await expect(
      page.getByText('Mesajınız alındı. Ekibimiz en kısa sürede sizinle iletişime geçecektir.'),
    ).toBeVisible();
  });
});
