import type { Page } from '@playwright/test';
import { expect, test } from './fixtures';

const isMobile = (page: Page) => (page.viewportSize()?.width ?? 0) < 1024;

async function openMenu(page: Page, name: string) {
  if (isMobile(page)) await page.getByRole('button', { name }).click();
}

test('English home page', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    /One Ecosystem\.\s*Multiple Products\.\s*One Vision\./,
  );
});

test('Persian home page is laid out from right to left', async ({ page }) => {
  await page.goto('/fa');
  await expect(page.locator('html')).toHaveAttribute('lang', 'fa');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  const heading = page.getByRole('heading', { level: 1 });
  await expect(heading).toContainText('یک اکوسیستم');
  await expect(heading).toHaveCSS('direction', 'rtl');

  const logo = await page.getByRole('link', { name: 'صفحه‌ی اصلی Wanger' }).boundingBox();
  const language = await page.getByRole('link', { name: 'English' }).boundingBox();
  expect(logo?.x).toBeGreaterThan(language?.x ?? Infinity);

  await page.evaluate(() => document.fonts.ready);
  const loaded = await page.evaluate(() =>
    [...document.fonts].filter((font) => font.status === 'loaded').map((font) => font.family),
  );
  expect(loaded.join()).toContain('Vazirmatn');
});

test('the language choice is remembered for the home page only', async ({ page }) => {
  await page.goto('/about');
  await page.getByRole('link', { name: 'فارسی' }).click();
  await expect(page).toHaveURL('/fa/about');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');

  await page.goto('/');
  await expect(page).toHaveURL('/fa');
  await page.goto('/about');
  await expect(page).toHaveURL('/about');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');

  await page.goto('/fa');
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL('/');
});

test('main navigation works with the keyboard', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to main content' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();

  if (isMobile(page)) {
    const toggle = page.getByRole('button', { name: 'Open menu' });
    await toggle.focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Escape');
    await expect(toggle).toBeFocused();
    await page.keyboard.press('Enter');
  }
  const nav = page.getByRole('navigation', { name: 'Main' });
  await nav.getByRole('link', { name: 'Platform' }).focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL('/platform');
  await expect(page.getByRole('main')).toBeFocused();
});

test('the menu closes after following a link', async ({ page }) => {
  await page.goto('/fa');
  await openMenu(page, 'باز کردن منو');
  const nav = page.getByRole('navigation', { name: 'اصلی' });
  await nav.getByRole('link', { name: 'محصولات' }).click();
  await expect(page).toHaveURL('/fa/products');
  await expect(nav).toBeVisible({ visible: !isMobile(page) });
});

test('from the directory to a product with a public address', async ({ page }) => {
  await page.goto('/products');
  await page.getByRole('main').getByRole('link', { name: 'Wanger Architect' }).click();
  await expect(page).toHaveURL('/products/architect');
  const access = page.getByRole('link', { name: /View the public preview/ });
  await expect(access).toHaveAttribute(
    'href',
    'https://wanger-architect-public-preview.onrender.com/',
  );
  await expect(access).toHaveAttribute('rel', 'noopener noreferrer');

  const warning = await page
    .getByText('Do not upload real or confidential project files')
    .boundingBox();
  const link = await access.boundingBox();
  if (isMobile(page)) expect(warning?.y).toBeLessThan(link?.y ?? 0);
});

for (const [slug, access] of [
  ['medtrack', 'Not open to the public yet'],
  ['academy', 'No online version. You can install it on your own computer.'],
  ['couples', 'Not open to the public yet'],
  ['hub', 'Not open to the public yet'],
  ['platform', 'Not open to the public yet'],
] as const) {
  test(`${slug} has no public address, so it has no launch button`, async ({ page }) => {
    await page.goto(`/products/${slug}`);
    const facts = page.getByRole('region', { name: 'Facts' });
    await expect(facts.getByText(access)).toBeVisible();
    await expect(facts.getByRole('link')).toHaveCount(0);
  });
}

test('the Couples warning is visible without scrolling on a large screen', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/products/couples');
  await expect(page.getByText('Do not enter private or sensitive information')).toBeInViewport();
  await expect(page.getByText('Anyone who has the link')).toBeInViewport();
  await page.goto('/fa/products/couples');
  await expect(page.getByText('اطلاعات خصوصی یا حساس وارد نکنید')).toBeInViewport();
});

test('the health warning is visible without scrolling on a large screen', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/products/medtrack');
  await expect(page.getByText('Do not enter real health information')).toBeInViewport();
  await page.goto('/fa/products/medtrack');
  await expect(page.getByText('اطلاعات واقعی سلامت را وارد نکنید')).toBeInViewport();
});

test('the screenshot dialog closes with Escape and returns focus', async ({ page }) => {
  await page.goto('/products/architect');
  const trigger = page.getByRole('button', { name: /Enlarge image/ });
  await trigger.click();
  const dialog = page.getByRole('dialog', { name: 'Wanger Architect' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Close' })).toBeFocused();
  // The page behind an open dialog cannot be reached with the keyboard.
  for (let step = 0; step < 3; step += 1) {
    await page.keyboard.press('Tab');
    const outside = await page.evaluate(() => {
      const element = document.activeElement;
      return element !== document.body && !element?.closest('dialog');
    });
    expect(outside).toBe(false);
  }
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('legal pages are reachable from the footer', async ({ page }) => {
  await page.goto('/');
  for (const [name, url] of [
    ['Privacy Policy', '/legal/privacy'],
    ['Terms of Service', '/legal/terms'],
    ['Cookie Policy', '/legal/cookies'],
  ] as const) {
    await page.getByRole('contentinfo').getByRole('link', { name }).click();
    await expect(page).toHaveURL(url);
    await expect(page.getByRole('heading', { level: 1, name })).toBeVisible();
    await expect(page.getByText('Draft, not yet legally reviewed')).toBeVisible();
  }
});

test('the site sets no cookies and loads nothing from other origins', async ({ page, context }) => {
  const foreign: string[] = [];
  page.on('request', (request) => {
    if (new URL(request.url()).hostname !== '127.0.0.1') foreign.push(request.url());
  });
  await page.goto('/');
  await page.goto('/fa/products/medtrack');
  await page.waitForLoadState('networkidle');
  expect(foreign).toEqual([]);
  expect(await context.cookies()).toEqual([]);
});

test.describe('missing pages', () => {
  test.use({ allowedErrors: [/status of 404/] });

  test('return 404 in the right language', async ({ page }) => {
    const english = await page.goto('/products/nope');
    expect(english?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('This page does not exist');

    const persian = await page.goto('/fa/nope');
    expect(persian?.status()).toBe(404);
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('این صفحه وجود ندارد');
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('pages are complete', async ({ page }) => {
    await page.goto('/fa/products/architect');
    await expect(page).toHaveTitle(/Wanger Architect/);
    await expect(page.getByText('مدیریت پروژه', { exact: true })).toBeVisible();
  });
});
