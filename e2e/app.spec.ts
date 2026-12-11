import { expect, type Page, test } from '@playwright/test';

// en e2e no hay tipos de Ionic y me basta con los dos métodos que uso
interface SlidingItem {
  open: (side: 'start' | 'end') => Promise<void>;
  getOpenAmount: () => Promise<number>;
}

const consoleProblems = (page: Page): string[] => {
  const problems: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error' || message.type() === 'warning') problems.push(message.text());
  });
  page.on('pageerror', (error) => problems.push(error.message));
  return problems;
};

test('visits the app root url', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Recepción de paquetes' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'LTK-4092-ES' })).toBeVisible();
});

test('quick actions in PackageCard update only the selected package', async ({ page }) => {
  const problems = consoleProblems(page);
  await page.goto('/');

  const firstCard = page.locator('ion-item-sliding').filter({ hasText: 'LTK-4092-ES' });
  const inspect = page.getByRole('button', { name: 'Marcar LTK-4092-ES como inspeccionado' });
  const reject = page.getByRole('button', { name: 'Marcar LTK-4092-ES como rechazado' });

  await expect(firstCard.locator('ion-badge')).toHaveText('En tránsito');
  await inspect.click();
  await expect(firstCard.locator('ion-badge')).toHaveText('Inspeccionado');
  await expect(inspect).toBeDisabled();
  await expect(reject).toBeEnabled();
  await expect(page.locator('ion-item-sliding').filter({ hasText: 'LTK-4161-ES' }).locator('ion-badge')).toHaveText(
    'En tránsito',
  );

  await reject.click();
  await expect(firstCard.locator('ion-badge')).toHaveText('Rechazado');
  await expect(reject).toBeDisabled();
  expect(problems).toEqual([]);
});

test('swipe options still work and filters keep the card identity', async ({ page }) => {
  await page.goto('/');

  const card = page.locator('ion-item-sliding').filter({ hasText: 'LTK-4161-ES' });
  await card.evaluate(async (element) => (element as unknown as SlidingItem).open('end'));
  await card.getByRole('button', { name: 'Rechazar', exact: true }).click();
  await expect(card.locator('ion-badge')).toHaveText('Rechazado');
  await expect.poll(() => card.evaluate((element) => (element as unknown as SlidingItem).getOpenAmount())).toBe(0);

  await page.getByRole('searchbox').fill('ltk-41');
  await page.locator('ion-segment-button[value="STANDARD"]').click();
  await expect(page.locator('ion-item-sliding')).toHaveCount(2);
  await expect(card.locator('ion-badge')).toHaveText('Rechazado');
});
