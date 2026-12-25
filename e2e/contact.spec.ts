import AxeBuilder from '@axe-core/playwright';
import { expect, FIXTURE_URL, test, WCAG } from './fixtures';

const TEXT = {
  en: {
    url: '/contact',
    name: 'Your name',
    message: 'Message',
    submit: 'Continue in your email app',
    nameError: 'Enter your name.',
    opened: 'Not sent yet: check your email app',
    copy: 'Copy the message',
  },
  fa: {
    url: '/fa/contact',
    name: 'نام شما',
    message: 'پیام',
    submit: 'ادامه در برنامه‌ی ایمیل',
    nameError: 'نام خود را وارد کنید.',
    opened: 'هنوز ارسال نشده؛ برنامه‌ی ایمیل را ببینید',
    copy: 'کپی کردن پیام',
  },
} as const;

for (const text of Object.values(TEXT)) {
  test(`the contact form at ${text.url} works and never claims delivery`, async ({ page }) => {
    // Any request beyond the page's own files would mean the message left the browser.
    const requests: string[] = [];
    await page.goto(`${FIXTURE_URL}${text.url}`);
    await page.waitForLoadState('networkidle');
    page.on('request', (request) => {
      if (!request.url().startsWith('mailto:')) requests.push(request.url());
    });

    const address = page.getByRole('main').getByRole('link', { name: 'hello@example.com' });
    await expect(address).toHaveAttribute('href', 'mailto:hello@example.com');
    await expect(address).toHaveCSS('direction', 'ltr');

    const name = page.getByRole('textbox', { name: text.name });
    const message = page.getByRole('textbox', { name: text.message });
    const submit = page.getByRole('button', { name: text.submit });
    await submit.click();
    await expect(name).toBeFocused();
    await expect(name).toHaveAccessibleDescription(text.nameError);
    await expect(page.getByText(text.opened)).toBeHidden();

    await name.fill('Sara سارا');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await expect(message).toBeFocused();
    await message.fill('Hello & سلام?\nSecond line');
    await submit.click();
    await expect(page.getByText(text.opened)).toBeVisible();
    await expect(page.getByRole('button', { name: text.copy })).toBeVisible();
    await expect(message).toHaveValue('Hello & سلام?\nSecond line');
    expect(requests).toEqual([]);

    const { violations } = await new AxeBuilder({ page }).withTags(WCAG).analyze();
    expect(violations.map(({ id }) => id)).toEqual([]);
  });
}
