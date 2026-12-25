import { readdirSync } from 'node:fs';
import { test as base, expect } from '@playwright/test';
import { FIXTURE_PORT } from './ports';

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

export const WCAG = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

/** Every page in the build, so a new page is tested without being added to a list. */
export const pageUrls = readdirSync('dist', { recursive: true, encoding: 'utf8' })
  .filter((file) => file.endsWith('.html') && !file.endsWith('404.html'))
  .map((file) => `/${file.replaceAll('\\', '/').replace(/(^index)?\.html$/, '')}`)
  .toSorted();

export const FIXTURE_URL = `http://127.0.0.1:${FIXTURE_PORT}`;
