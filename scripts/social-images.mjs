// Regenerates the social sharing images and the touch icon. Run by hand after a brand change:
//   node scripts/social-images.mjs
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const path = (relative) => fileURLToPath(new URL(relative, import.meta.url));
const dataUrl = async (file, type) =>
  `data:${type};base64,${(await readFile(path(file))).toString('base64')}`;

const latin = await dataUrl(
  '../node_modules/@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2',
  'font/woff2',
);
const arabic = await dataUrl(
  '../node_modules/@fontsource-variable/vazirmatn/files/vazirmatn-arabic-wght-normal.woff2',
  'font/woff2',
);
const icon = await dataUrl('../public/favicon.svg', 'image/svg+xml');

const variants = {
  en: { dir: 'ltr', font: 'Latin', lineHeight: 1.08, spacing: '-0.03em' },
  fa: { dir: 'rtl', font: 'Arabic', lineHeight: 1.4, spacing: '0' },
};

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [language, { dir, font, lineHeight, spacing }] of Object.entries(variants)) {
  const locale = JSON.parse(await readFile(path(`../src/i18n/locales/${language}.json`), 'utf8'));
  const { ecosystem, products, vision } = locale.brand.messageLines;
  await page.setContent(`
    <style>
      @font-face { font-family: Latin; src: url(${latin}); font-weight: 400 700; }
      @font-face { font-family: Arabic; src: url(${arabic}); font-weight: 100 900; }
      body { margin: 0; box-sizing: border-box; width: 1200px; height: 630px; padding: 72px 80px;
        display: flex; flex-direction: column; justify-content: space-between;
        background: #0a1a33; color: #f2f6fc; font-family: ${font}, Latin; }
      b { font: 700 44px Latin; letter-spacing: -0.04em; }
      h1 { margin: 0; font-size: 92px; font-weight: 600; line-height: ${lineHeight}; letter-spacing: ${spacing}; }
      span { display: block; } span:last-child { color: #8db4ff; }
    </style>
    <body dir="${dir}"><b>Wanger</b>
    <h1><span>${ecosystem}</span><span>${products}</span><span>${vision}</span></h1></body>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path(`../public/images/social-${language}.png`) });
}
await page.setViewportSize({ width: 180, height: 180 });
await page.setContent(
  `<style>body{margin:0;background:#0a1a33}img{display:block;width:180px}</style><img src="${icon}">`,
);
await page.screenshot({ path: path('../public/apple-touch-icon.png') });
await browser.close();
