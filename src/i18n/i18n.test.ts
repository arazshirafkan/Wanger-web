import { describe, expect, it, vi } from 'vitest';
import { getI18n } from '.';
import en from './locales/en.json';
import fa from './locales/fa.json';
import { LANGUAGE_STORAGE_KEY, readLanguagePreference, saveLanguagePreference } from './preference';

function flatten(value: object, prefix = ''): Map<string, string> {
  return new Map(
    Object.entries(value).flatMap(([key, child]): [string, string][] =>
      typeof child === 'string'
        ? [[prefix + key, child]]
        : [...flatten(child as object, `${prefix}${key}.`)],
    ),
  );
}

const english = flatten(en);
const persian = flatten(fa);
const placeholders = (text: string) => (text.match(/\{\{\w+\}\}/g) ?? []).toSorted();

// These values are brand names or symbols, so they are the same in both languages.
const LANGUAGE_NEUTRAL = new Set([
  'footer.company',
  'footer.copyright',
  'product.metaTitle',
  'updates.articleMetaTitle',
  'legal.metaTitle',
  'platform.services.hub.name',
  'platform.services.identity.name',
  'platform.services.platform.name',
]);

describe('language files', () => {
  it('have exactly the same keys', () => {
    expect([...persian.keys()]).toEqual([...english.keys()]);
  });

  it('use the same placeholders', () => {
    for (const [key, text] of english) {
      expect(placeholders(persian.get(key) ?? ''), key).toEqual(placeholders(text));
    }
  });

  it('are fully translated', () => {
    for (const [key, text] of persian) {
      expect(text.trim(), key).not.toBe('');
      if (!LANGUAGE_NEUTRAL.has(key)) expect(text, key).toMatch(/[\u0600-\u06ff]/);
    }
    for (const [key, text] of english) expect(text, key).not.toMatch(/[\u0600-\u06ff]/);
  });

  it('use Persian letters, not their Arabic look-alikes', () => {
    for (const [key, text] of persian) expect(text, key).not.toMatch(/[يك٠-٩]/);
  });
});

describe('getI18n', () => {
  it('keeps one independent instance per language', async () => {
    const [first, second, other] = await Promise.all([getI18n('en'), getI18n('en'), getI18n('fa')]);
    expect(first).toBe(second);
    expect(first.t('nav.products')).toBe('Products');
    expect(other.t('nav.products')).toBe('محصولات');
  });
});

describe('language preference', () => {
  it('is saved and read back', () => {
    expect(readLanguagePreference()).toBeNull();
    saveLanguagePreference('fa');
    expect(readLanguagePreference()).toBe('fa');
  });

  it('ignores unknown stored values', () => {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, '<script>');
    expect(readLanguagePreference()).toBeNull();
  });

  it('survives blocked storage', () => {
    const blocked = vi.spyOn(window, 'localStorage', 'get').mockImplementation(() => {
      throw new DOMException('denied', 'SecurityError');
    });
    expect(readLanguagePreference()).toBeNull();
    expect(() => {
      saveLanguagePreference('fa');
    }).not.toThrow();
    blocked.mockRestore();
  });
});
