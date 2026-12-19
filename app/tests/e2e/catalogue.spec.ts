import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';

const catalogue = JSON.parse(readFileSync(new URL('../../src/data/catalogue.json', import.meta.url), 'utf8')) as { slug: string }[];

const slugs = process.env.CAT_SLUGS ? process.env.CAT_SLUGS.split(',') : catalogue.map(p => p.slug);

async function open(page: Page, slug: string, problems: string[]) {
  page.on('pageerror', e => problems.push(`script error: ${String(e)}`));
  page.on('console', m => { if (m.type() === 'error' && !/GPU stall|GL Driver/.test(m.text())) problems.push(`console: ${m.text()}`); });
  page.on('response', r => { if (r.status() >= 400) problems.push(`${r.status()} ${r.url()}`); });
  await page.addInitScript(() => { try { sessionStorage.setItem('x', '1'); localStorage.setItem('sx-bg-mode', 'off'); } catch { /* ignore */ } });
  await page.goto(`/${slug}`);
  await expect(page.locator('.cv canvas')).toBeVisible({ timeout: 90_000 });
  await expect(page.locator('.vk-load')).toHaveCount(0, { timeout: 90_000 });
}

for (const slug of slugs) {
  /* Clicks use dispatchEvent: animated models make headless software rendering so slow that Playwright's 'element is stable' check can starve. */
test(`model page /${slug} loads, switches model and selects a part`, async ({ page }) => {
    const problems: string[] = [];
    await open(page, slug, problems);
    const tabs = page.getByRole('tab');
    expect(await tabs.count()).toBeGreaterThan(0);
    const first = await page.locator('#info h2').innerText();
    if ((await tabs.count()) > 1) { await tabs.nth(1).dispatchEvent('click'); await expect(page.locator('#info h2')).not.toHaveText(first); }
    const part = page.locator('.vk-parts button').first();
    await part.dispatchEvent('click'); await expect(part).toHaveAttribute('aria-pressed', 'true'); await expect(page.locator('.cat-pinfo')).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    expect(problems).toEqual([]);
  });
}

test('breakers: fault modes and the action button drive the model', async ({ page }) => {
  const problems: string[] = [];
  await open(page, 'breakers', problems);
  const action = page.getByRole('button', { name: /Apply|Trip|fault/i }).first();
  const before = await page.locator('.vk-ov.tl [role=status]').innerText();
  await action.click();
  await expect(page.locator('.vk-ov.tl [role=status]')).not.toHaveText(before, { timeout: 15_000 });
  const mode = page.locator('.cat-seg button').nth(1);
  await mode.click(); await expect(mode).toHaveAttribute('aria-pressed', 'true');
  expect(problems).toEqual([]);
});

test('theme switch keeps the page readable', async ({ page }) => {
  const problems: string[] = [];
  await open(page, 'breakers', problems);
  await page.evaluate(() => (window as unknown as { SXTheme: { set(t: string): void } }).SXTheme.set('light'));
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  const color = await page.locator('#info h2').evaluate(el => getComputedStyle(el).color);
  expect(color).not.toBe('rgb(255, 255, 255)');
  expect(problems).toEqual([]);
});
