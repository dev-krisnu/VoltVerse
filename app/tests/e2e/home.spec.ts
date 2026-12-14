import { expect, test } from '@playwright/test';

test('home loads without errors, fits the screen and opens a category', async ({ page }) => {
  const problems: string[] = [];
  page.on('pageerror', e => problems.push(String(e)));
  page.on('console', m => { if (m.type() === 'error') problems.push(m.text()); });
  page.on('response', r => { if (r.status() >= 400) problems.push(`${r.status()} ${r.url()}`); });

  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('explored in 3D');
  await expect(page.getByRole('link', { name: /Simulate-X Electrical home/ })).toBeVisible();

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);

  const cat = page.getByRole('button', { name: /Transformer/ });
  await cat.click();
  await expect(cat).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('link', { name: /3D Transformer/ })).toHaveAttribute('href', '/transformer-explorer.html');
  expect(problems).toEqual([]);
});

test('unknown route shows the not-found state', async ({ page }) => {
  await page.goto('/no-such-page');
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
});
