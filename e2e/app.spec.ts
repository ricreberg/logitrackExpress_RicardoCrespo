import { expect, test } from '@playwright/test';

test('visits the app root url', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Recepción de paquetes' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'LTK-4092-ES' })).toBeVisible();
});
