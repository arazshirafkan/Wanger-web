import type { Page } from '@playwright/test';
import { expect, test } from './fixtures';

/**
 * The Cross-Origin-Opener-Policy header in a real browser. The firefox-desktop project switches the
 * policy off, so this file runs in Firefox with its normal settings. It waits for what is on screen
 * and never for the load event, which Playwright can miss there.
 */
const OTHER_SITE = 'http://other-site.test/';

async function openFromOtherSite(page: Page, address: string): Promise<Page> {
  await page.goto(OTHER_SITE);
  const popup = page.waitForEvent('popup');
  await page.evaluate((target) => {
    const button = document.createElement('button');
    button.textContent = 'open';
    button.onclick = () => {
      Object.assign(window, { popup: window.open(target) });
    };
    document.body.append(button);
  }, address);
  await page.getByRole('button', { name: 'open' }).click();
  return popup;
}

const handleIsClosed = (page: Page) =>
  page.evaluate(() => (window as unknown as { popup: Window }).popup.closed);

test.beforeEach(async ({ context }) => {
  // Two pages of another site, without any policy.
  await context.route(`${OTHER_SITE}**`, (route) =>
    route.fulfill({
      contentType: 'text/html',
      body: '<!DOCTYPE html><title>Other</title><h1>Other site</h1>',
    }),
  );
});

test('a site that opens this website in a window loses its hold on it', async ({
  page,
  baseURL,
}) => {
  await openFromOtherSite(page, `${baseURL ?? ''}/about`);
  // The browser reports a window it has cut off as closed.
  await expect.poll(() => handleIsClosed(page)).toBe(true);
});

test('the same check sees an open window when there is no policy', async ({ page }) => {
  const popup = await openFromOtherSite(page, `${OTHER_SITE}second`);
  await expect(popup.getByRole('heading', { name: 'Other site' })).toBeVisible();
  expect(await handleIsClosed(page)).toBe(false);
});

test('moving through the website works with the policy on', async ({ page, baseURL }) => {
  // Enter the site directly so the test starts in the browsing context governed by its COOP
  // response. Cross-origin opener isolation is covered by the two popup tests above; navigating
  // from a synthetic foreign origin here is unreliable in WebKit after its context-group switch.
  await page.goto(`${baseURL ?? ''}/products`);
  await page.getByRole('main').getByRole('link', { name: 'Wanger Couples' }).click();
  await expect(page).toHaveURL(/\/products\/couples$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Wanger Couples' })).toBeVisible();
  await page.getByRole('link', { name: 'فارسی' }).click();
  await expect(page).toHaveURL('/fa/products/couples');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await page.goBack();
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
});
