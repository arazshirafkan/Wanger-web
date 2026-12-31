import { screen, waitFor, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { getProductUrl } from '@/config/destinations';
import { products } from '@/content/products';
import { updates } from '@/content/updates';
import { LANGUAGE_STORAGE_KEY } from '@/i18n/preference';
import { allPagePaths } from '@/seo/pages';
import { renderApp } from '@/test/render';

const heading = (name: string | RegExp) => screen.findByRole('heading', { level: 1, name });

describe('pages', () => {
  it.each(allPagePaths.flatMap((path) => [path, path === '/' ? '/fa' : `/fa${path}`]))(
    '%s renders one main heading and no missing translation',
    async (url) => {
      const { container } = renderApp(url);
      await screen.findByRole('heading', { level: 1 });
      expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
      // i18next shows the key itself when a translation is missing.
      expect(container.textContent).not.toMatch(/\b(home|nav|product|trust|legal)\.[a-z]+[A-Z.]/);
      expect(container.textContent).not.toMatch(/\{\{|undefined|\[object/);
    },
  );
});

/** All text a visitor can see or hear, without parts that are marked as another language. */
function readableText(container: HTMLElement, language: string): string[] {
  const own = (element: Element | null) =>
    element?.closest('[lang]')?.getAttribute('lang') !== (language === 'fa' ? 'en' : 'fa');
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
  const texts: string[] = [];
  while (walker.nextNode()) {
    if (own(walker.currentNode.parentElement)) texts.push(walker.currentNode.textContent ?? '');
  }
  for (const element of container.querySelectorAll('[aria-label],[alt],[placeholder],[title]')) {
    if (!own(element)) continue;
    for (const name of ['aria-label', 'alt', 'placeholder', 'title']) {
      texts.push(element.getAttribute(name) ?? '');
    }
  }
  return texts;
}

// Names and version numbers that are written in Latin letters in Persian text too.
const LATIN_NAMES =
  /Wanger (Architect|Academy|MedTrack|Couples|Hub|Platform|ID)|Academy Engine|eSpeak NG|OAuth 2\.0|OpenID Connect|Issue|MP4|0\.1\.0-beta\.1/g;

describe('rendered language', () => {
  it.each(allPagePaths)(
    '%s has no Persian in English and no English phrases in Persian',
    async (path) => {
      const english = renderApp(path);
      await screen.findByRole('heading', { level: 1 });
      for (const text of readableText(english.container, 'en')) {
        expect(text).not.toMatch(/[\u0600-\u06ff]/);
      }
      english.unmount();

      const persian = renderApp(path === '/' ? '/fa' : `/fa${path}`);
      await screen.findByRole('heading', { level: 1 });
      for (const text of readableText(persian.container, 'fa')) {
        const rest = text.replace(LATIN_NAMES, '');
        expect(rest, text).not.toMatch(/[a-z]+ [a-z]+/i);
        expect(rest, text).not.toMatch(/[0-9]/);
        // Latin punctuation next to Persian letters.
        expect(rest, text).not.toMatch(/[\u0600-\u06ff][,;?]/);
      }
    },
  );
});

describe('language switching', () => {
  it('opens the same page in Persian, right to left, and remembers it', async () => {
    const { user, router } = renderApp('/products/medtrack');
    await heading('Wanger MedTrack');
    await user.click(screen.getByRole('link', { name: 'فارسی' }));
    await screen.findByRole('heading', { name: 'مشخصات' });
    expect(router.state.location.pathname).toBe('/fa/products/medtrack');
    expect(document.documentElement).toHaveAttribute('lang', 'fa');
    expect(document.documentElement).toHaveAttribute('dir', 'rtl');
    expect(localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('fa');

    await user.click(screen.getByRole('link', { name: 'English' }));
    await screen.findByRole('heading', { name: 'Facts' });
    expect(router.state.location.pathname).toBe('/products/medtrack');
    expect(document.documentElement).toHaveAttribute('dir', 'ltr');
    expect(localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('en');
  });
});

describe('navigation', () => {
  it('keeps the language, updates the title and moves focus to the new page', async () => {
    const { user, router } = renderApp('/fa');
    await heading(/یک اکوسیستم/);
    const nav = screen.getByRole('navigation', { name: 'اصلی' });
    await user.click(within(nav).getByRole('link', { name: 'پلتفرم' }));
    await heading('استقلال از پایه');
    expect(router.state.location.pathname).toBe('/fa/platform');
    expect(document.title).toBe('پلتفرم و معماری | Wanger');
    expect(within(nav).getByRole('link', { name: 'پلتفرم' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    await waitFor(() => {
      expect(screen.getByRole('main')).toHaveFocus();
    });
  });

  it('opens and closes the menu, also with Escape', async () => {
    const { user } = renderApp('/');
    await user.click(await screen.findByRole('button', { name: 'Open menu' }));
    expect(screen.getByRole('button', { name: 'Close menu' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    await user.keyboard('{Escape}');
    const toggle = screen.getByRole('button', { name: 'Open menu' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(toggle).toHaveFocus();
  });
});

describe('product directory', () => {
  it('filters, shows an empty state and recovers from it', async () => {
    const { user } = renderApp('/products');
    await heading('Products');
    expect(screen.getByText(`${products.length} products`)).toBeInTheDocument();

    await user.selectOptions(screen.getByRole('combobox', { name: 'Status' }), 'In development');
    expect(screen.getByText(`${products.length} products`)).toBeInTheDocument();

    await user.type(screen.getByRole('searchbox', { name: 'Search products' }), 'zzz');
    expect(screen.getByText('No product matches these filters')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Clear filters' }));
    expect(screen.getByText(`${products.length} products`)).toBeInTheDocument();
  });

  it('opens a product page', async () => {
    const { user } = renderApp('/products');
    await heading('Products');
    await user.click(within(screen.getByRole('main')).getByRole('link', { name: 'Wanger Hub' }));
    await heading('Wanger Hub');
  });
});

describe('product pages', () => {
  it.each(products)('$name offers an access link only if there is one', async (product) => {
    renderApp(`/products/${product.slug}`);
    await heading(product.name);
    const facts = screen.getByRole('region', { name: 'Facts' });
    const url = getProductUrl(product.id);
    if (url) expect(within(facts).getByRole('link')).toHaveAttribute('href', url);
    else {
      expect(within(facts).queryByRole('link')).not.toBeInTheDocument();
      const installable = product.features.some(({ status }) => status === 'available');
      const access = installable ? /You can install it/ : 'Not open to the public yet';
      expect(within(facts).getByText(access)).toBeInTheDocument();
    }
  });

  it('shows the limits of a product before its access link', async () => {
    renderApp('/products/architect');
    const warning = await screen.findByText(/Do not upload real or confidential/);
    const access = screen.getByRole('link', { name: /View the public preview/ });
    expect(warning.compareDocumentPosition(access)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  });

  it('enlarges the screenshot in a dialog', async () => {
    const { user } = renderApp('/products/architect');
    await user.click(await screen.findByRole('button', { name: /Enlarge image/ }));
    expect(screen.getByRole('dialog', { name: 'Wanger Architect' })).toBeVisible();
  });
});

describe('updates', () => {
  it('can be filtered by type', async () => {
    const { user } = renderApp('/updates');
    await heading('Updates');
    const count = () =>
      within(screen.getByRole('main')).getAllByRole('heading', { level: 2 }).length;
    expect(count()).toBe(updates.length);
    await user.click(screen.getByRole('radio', { name: 'Release notes' }));
    expect(count()).toBe(updates.filter(({ type }) => type === 'release-notes').length);
  });
});

describe('missing content', () => {
  it.each(['/nope', '/products/nope', '/updates/nope', '/legal/nope'])(
    '%s shows the not-found page',
    async (url) => {
      renderApp(url);
      await heading('This page does not exist');
    },
  );

  it('is translated', async () => {
    renderApp('/fa/products/nope');
    await heading('این صفحه وجود ندارد');
  });
});

describe('contact', () => {
  it('shows no form while there is no mailbox', async () => {
    const { container } = renderApp('/contact');
    await screen.findByText('A general contact address is not available yet');
    expect(container.querySelector('form')).toBeNull();
  });
});
