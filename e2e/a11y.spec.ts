import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

import { menu } from '../src/navigation/menu';

/**
 * Automatisk granskning mot WCAG 2.2 nivå A och AA med axe-core.
 * Fångar ungefär hälften av alla WCAG-fel. Resten kräver manuell genomgång
 * med skärmläsare (VoiceOver, TalkBack), se docs/tillganglighet.md.
 */
// I Test1-bygget visas en introduktion vid första start. Testerna börjar som en återkommande besökare.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    window.localStorage.setItem('jaktappen:test1.introSeen', 'true');
  });
});

const WCAG = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa'];

for (const item of menu) {
  test(`${item.label}: inga WCAG-fel enligt axe`, async ({ page }) => {
    await page.goto(item.href);
    await expect(page.getByRole('tablist')).toBeVisible();
    const result = await new AxeBuilder({ page }).withTags(WCAG).analyze();
    // Skydd mot att en tom sida räknas som godkänd.
    expect(result.passes.length).toBeGreaterThan(10);
    expect(result.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.length})`)).toEqual([]);
  });
}

/** Undersidor. Läggs till här när nya sidor byggs. */
const pages = [
  '/trana/runda?typ=alla-format',
  '/trana/sparade',
  '/infor/radjur-vaktjakt',
  '/infor/uppskjutning',
  '/infor/nytt',
  '/infor/aret-runt',
  '/sla-upp/arter',
  '/sla-upp/ordlista',
  '/laget/duell',
  '/laget/topplista',
  '/laget/paket',
  '/laget/bjud-in',
  '/laget/nytt',
  '/laget/nytt/nyhet-1',
  '/pass',
  '/kalender',
  '/installningar',
  '/valkommen',
  '/feedback',
  '/integritet',
];

for (const path of pages) {
  test(`${path}: inga WCAG-fel enligt axe`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole('heading').first()).toBeVisible();
    const result = await new AxeBuilder({ page }).withTags(WCAG).analyze();
    expect(result.passes.length).toBeGreaterThan(5);
    expect(result.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.length})`)).toEqual([]);
  });
}

test('sidan är på svenska', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'sv');
});

test('ingen sidledes rullning vid 320 px bredd (WCAG 1.4.10)', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('/');
  await expect(page.getByRole('tablist')).toBeVisible();
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test('menyn går att använda med tangentbord', async ({ page }) => {
  await page.goto('/');
  const tab = page.getByRole('tab', { name: menu[1].label });
  await tab.focus();
  await expect(tab).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(new RegExp(`${menu[1].href}$`));
});

test('synlig fokusmarkering på flikarna (WCAG 2.4.7)', async ({ page }) => {
  await page.goto('/');
  const tab = page.getByRole('tab', { name: menu[2].label });
  await page.keyboard.press('Tab');
  await tab.focus();
  const outline = await tab.evaluate((el) => {
    const s = getComputedStyle(el);
    return { style: s.outlineStyle, width: parseFloat(s.outlineWidth) };
  });
  expect(outline.style).not.toBe('none');
  expect(outline.width).toBeGreaterThan(0);
});
