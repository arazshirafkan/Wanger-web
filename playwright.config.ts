import { defineConfig, devices } from '@playwright/test';
import { FIXTURE_PORT, PREVIEW_PORT } from './e2e/ports';

const server = (port: number, directory: string) => ({
  command: 'node scripts/serve.mjs',
  env: { PORT: String(port), BUILD_DIR: directory },
  url: `http://127.0.0.1:${port}/robots.txt`,
  reuseExistingServer: false,
});

/** These read files and HTTP answers, so running them in one browser is enough. */
const ONCE = /(server|production)\.spec\.ts/;
/** Needs the browser's own process isolation, which the firefox-desktop project switches off. */
const ISOLATION = /isolation\.spec\.ts/;

/**
 * Runs against real builds, served with the same headers as Cloudflare Pages: dist/ is a preview,
 * dist-fixture/ has every setting filled in. The mobile projects are emulations, not real devices.
 */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: `http://127.0.0.1:${PREVIEW_PORT}`,
    contextOptions: { reducedMotion: 'reduce' },
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'http', testMatch: ONCE, use: { ...devices['Desktop Chrome'] } },
    { name: 'chromium-desktop', testIgnore: ONCE, use: { ...devices['Desktop Chrome'] } },
    { name: 'chromium-mobile', testIgnore: ONCE, use: { ...devices['Pixel 7'] } },
    {
      name: 'firefox-desktop',
      testIgnore: [ONCE, ISOLATION],
      use: {
        ...devices['Desktop Firefox'],
        launchOptions: {
          // Firefox moves a page with a Cross-Origin-Opener-Policy header to another process, and
          // Playwright then sometimes misses the load event of a page that did load
          // (https://bugzilla.mozilla.org/show_bug.cgi?id=1706353). The header itself is still
          // sent, and server.spec.ts checks it. This project therefore says nothing about how
          // Firefox applies the policy; firefox-isolation covers that with normal settings.
          firefoxUserPrefs: { 'browser.tabs.remote.useCrossOriginOpenerPolicy': false },
        },
      },
    },
    { name: 'firefox-isolation', testMatch: ISOLATION, use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit-desktop', testIgnore: ONCE, use: { ...devices['Desktop Safari'] } },
    { name: 'webkit-mobile', testIgnore: ONCE, use: { ...devices['iPhone 15'] } },
  ],
  webServer: [server(PREVIEW_PORT, 'dist'), server(FIXTURE_PORT, 'dist-fixture')],
});
