import { test as base, expect } from '@playwright/test';

/** Fails a test on any console error, uncaught exception or blocked resource. */
export const test = base.extend<{ allowedErrors: RegExp[]; cleanConsole: undefined }>({
  allowedErrors: [[], { option: true }],
  cleanConsole: [
    async ({ page, allowedErrors }, use) => {
      const problems: string[] = [];
      page.on('pageerror', (error) => problems.push(error.message));
      page.on('console', (message) => {
        if (message.type() === 'error' || message.type() === 'warning') {
          problems.push(message.text());
        }
      });
      await use(undefined);
      expect(problems.filter((text) => !allowedErrors.some((rule) => rule.test(text)))).toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };

const paths = [
  '/',
  '/products',
  '/products/architect',
  '/products/medtrack',
  '/products/academy',
  '/products/couples',
  '/products/hub',
  '/products/platform',
  '/platform',
  '/about',
  '/trust',
  '/updates',
  '/updates/why-separate-stacks',
  '/contact',
  '/legal/privacy',
  '/legal/terms',
  '/legal/cookies',
];

export const pageUrls = paths.flatMap((path) => [path, path === '/' ? '/fa' : `/fa${path}`]);
