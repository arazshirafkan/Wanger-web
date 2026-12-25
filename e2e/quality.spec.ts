import AxeBuilder from '@axe-core/playwright';
import { expect, pageUrls, test, WCAG } from './fixtures';

for (const url of pageUrls) {
  test(`${url} is accessible and fits the screen`, async ({ page }) => {
    const failed: string[] = [];
    page.on('response', (response) => {
      if (response.status() >= 400) failed.push(response.url());
    });
    await page.goto(url);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    for (const landmark of ['banner', 'main', 'contentinfo'] as const) {
      await expect(page.getByRole(landmark)).toHaveCount(1);
    }
    for (const image of await page.getByRole('main').getByRole('img').all()) {
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() => image.evaluate((element) => (element as HTMLImageElement).naturalWidth))
        .toBeGreaterThan(0);
    }

    const { violations } = await new AxeBuilder({ page }).withTags(WCAG).analyze();
    expect(violations.map(({ id, nodes }) => `${id}: ${nodes[0]?.html ?? ''}`)).toEqual([]);

    expect(failed).toEqual([]);

    for (const width of [320, 360, 390, 768, 1024, 1280, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      // Polled because the page lays out again just after the resize. Real overflow stays and fails.
      await expect
        .poll(
          () =>
            page.evaluate(
              () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
            ),
          { message: `horizontal overflow at ${width}px`, timeout: 2000 },
        )
        .toBeLessThanOrEqual(0);
    }
  });
}

test('the open mobile menu is accessible', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/fa');
  await page.getByRole('button', { name: 'باز کردن منو' }).click();
  const { violations } = await new AxeBuilder({ page }).withTags(WCAG).analyze();
  expect(violations.map(({ id }) => id)).toEqual([]);
});

for (const url of ['/products/architect', '/fa/products/architect']) {
  test(`${url} shows where the keyboard focus is`, async ({ page }) => {
    await page.goto(url);
    const seen = new Set<string>();
    for (let step = 0; step < 60; step += 1) {
      await page.keyboard.press('Tab');
      const focus = await page.evaluate(async () => {
        // The skip link slides in, so look after the next frames.
        await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
        const element = document.activeElement;
        if (!element || element === document.body) return null;
        const box = element.getBoundingClientRect();
        const header = document.querySelector('header');
        const covered =
          !header?.contains(element) &&
          !element.matches('[href="#main"]') &&
          box.bottom <= (header?.getBoundingClientRect().bottom ?? 0);
        return {
          name: element.outerHTML.slice(0, 160),
          outline: getComputedStyle(element).outlineStyle,
          hidden: covered || box.top >= innerHeight || box.bottom <= 0,
        };
      });
      // The end of the page: focus has moved on to the browser's own controls.
      if (!focus) break;
      expect(focus.outline, focus.name).not.toBe('none');
      expect(focus.hidden, focus.name).toBe(false);
      seen.add(focus.name);
    }
    expect(seen.size).toBeGreaterThan(20);
  });
}

test('animation stops when the visitor asks for less motion', async ({ page }) => {
  await page.goto('/');
  const duration = await page
    .getByRole('main')
    .getByRole('link')
    .first()
    .evaluate((link) => parseFloat(getComputedStyle(link).transitionDuration));
  expect(duration).toBeLessThan(0.001);
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
});
