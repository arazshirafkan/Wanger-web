import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { getProductUrl, PRODUCT_DESTINATIONS } from '@/config/destinations';
import { toSafeExternalUrl } from '@/lib/url';
import { legalDocuments } from './legal';
import { FEATURE_STATUSES, getReleaseStage, products, RELEASE_STAGE_COUNT } from './products';
import { UPDATE_TYPES, updates } from './updates';

const PERSIAN = /[\u0600-\u06ff]/;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Finds every { en, fa } pair inside structured content. */
function collectLocalized(value: unknown, path = ''): { path: string; en: unknown; fa: unknown }[] {
  if (typeof value !== 'object' || value === null) return [];
  if ('en' in value && 'fa' in value) return [{ path, en: value.en, fa: value.fa }];
  return Object.entries(value).flatMap(([key, child]) => collectLocalized(child, `${path}.${key}`));
}

describe('product registry', () => {
  it('contains every initial product exactly once', () => {
    expect(products.map(({ name }) => name).toSorted()).toEqual([
      'Wanger Academy',
      'Wanger Architect',
      'Wanger Couples',
      'Wanger Hub',
      'Wanger MedTrack',
      'Wanger Platform',
    ]);
    expect(new Set(products.map(({ slug }) => slug)).size).toBe(products.length);
    expect(products.map(({ id }) => id).toSorted()).toEqual(
      Object.keys(PRODUCT_DESTINATIONS).toSorted(),
    );
  });

  it.each(products)('$name publishes only safe links', (product) => {
    const links = [
      product.repositoryUrl,
      product.documentation?.url,
      product.support?.url,
      product.privacyPolicyUrl?.en,
      product.privacyPolicyUrl?.fa,
      PRODUCT_DESTINATIONS[product.id].current,
    ].filter((link) => link != null);
    for (const link of links) expect(toSafeExternalUrl(link)).toBe(link);
  });

  it.each(products)('$name has an access label exactly when it has an address', (product) => {
    expect(product.accessLabel !== null).toBe(getProductUrl(product.id) !== null);
  });

  it.each(products)('$name states its limits and when it was checked', (product) => {
    expect(product.limitations.en.length).toBeGreaterThan(0);
    expect(product.lastVerified).toMatch(ISO_DATE);
  });

  it.each(products)('$name gives every feature a status it can support', (product) => {
    const statuses = product.features.map(({ status }) => status);
    for (const status of statuses) expect(FEATURE_STATUSES).toContain(status);
    // "Available" needs a place where a visitor can get the feature: an app or an install guide.
    if (statuses.includes('available')) {
      expect(getProductUrl(product.id) ?? product.documentation?.url).toBeTruthy();
    }
    // A product that is not released must show what is still missing.
    if (product.features.length > 0 && getReleaseStage(product.status) < 4) {
      expect(statuses.some((status) => status === 'in-development' || status === 'planned')).toBe(
        true,
      );
    }
  });

  it('always warns against real health data in MedTrack', () => {
    const medtrack = products.find(({ id }) => id === 'medtrack');
    expect(medtrack?.limitations.en[0]).toMatch(/^Do not enter real health information/);
    expect(medtrack?.limitations.fa[0]).toMatch(/^اطلاعات واقعی سلامت را وارد نکنید/);
    expect(medtrack?.limitations.en.join()).toContain('not a medical device');
  });

  it('always warns against private data in Couples and names the missing protection', () => {
    const couples = products.find(({ id }) => id === 'couples');
    expect(couples?.status).toBe('in-development');
    expect(couples?.accessLabel).toBeNull();
    // The note is on every card, the limitations are at the top of the product page.
    expect(couples?.statusNote.en).toMatch(/^Not ready for private or sensitive information/);
    expect(couples?.statusNote.fa).toMatch(/^برای اطلاعات خصوصی یا حساس آماده نیست/);
    expect(couples?.limitations.en[0]).toMatch(/^Do not enter private or sensitive information/);
    expect(couples?.limitations.fa[0]).toMatch(/^اطلاعات خصوصی یا حساس وارد نکنید/);
    const limitations = couples?.limitations.en.join(' ');
    expect(limitations).toContain('no personal sign-in');
    expect(limitations).toContain('Anyone who has the link');
    expect(limitations).toContain('cannot delete');
  });

  it('does not list features or an address for a planned product', () => {
    for (const product of products.filter(({ status }) => status === 'planned')) {
      expect(product.features).toEqual([]);
      expect(getProductUrl(product.id)).toBeNull();
    }
  });

  it('never links to the proposed domain', () => {
    expect(JSON.stringify([products, updates, legalDocuments, PRODUCT_DESTINATIONS])).not.toContain(
      'wanger.com',
    );
  });

  it.each(products.filter(({ image }) => image))('$name has all its image files', ({ image }) => {
    for (const name of Object.values(image?.name ?? {})) {
      for (const width of [640, 1280, 1920]) {
        const file = `public/images/products/${name}-${width}.webp`;
        expect(existsSync(resolve(file)), file).toBe(true);
      }
    }
  });

  it('orders the release stages', () => {
    const stages = (['planned', 'in-development', 'beta', 'live'] as const).map(getReleaseStage);
    expect(stages).toEqual([1, 2, 3, 4]);
    expect(getReleaseStage('maintenance')).toBe(RELEASE_STAGE_COUNT);
  });
});

describe('updates', () => {
  it('are unique, dated and sorted from new to old', () => {
    expect(new Set(updates.map(({ slug }) => slug)).size).toBe(updates.length);
    const dates = updates.map(({ date }) => date);
    for (const date of dates) expect(date).toMatch(ISO_DATE);
    expect(dates).toEqual(dates.toSorted().toReversed());
  });

  it('cover every supported type', () => {
    expect(new Set(updates.map(({ type }) => type))).toEqual(new Set(UPDATE_TYPES));
  });
});

describe('translated content', () => {
  const pairs = collectLocalized({ products, updates, legalDocuments });

  it('has the same structure in both languages', () => {
    expect(pairs.length).toBeGreaterThan(100);
    for (const { path, en, fa } of pairs) {
      expect(Array.isArray(fa), path).toBe(Array.isArray(en));
      if (Array.isArray(en) && Array.isArray(fa)) expect(fa.length, path).toBe(en.length);
    }
  });

  it('is not empty, and English text has no Persian letters', () => {
    for (const { path, en, fa } of pairs) {
      for (const text of [en].flat()) {
        expect(text, path).toBeTruthy();
        expect(PERSIAN.test(String(text)), path).toBe(false);
      }
      for (const text of [fa].flat()) expect(text, path).toBeTruthy();
    }
  });

  it('is written in Persian wherever it is a sentence', () => {
    for (const { path, fa } of pairs) {
      for (const text of [fa].flat().map(String)) {
        if (text.split(' ').length > 2) expect(PERSIAN.test(text), `${path}: ${text}`).toBe(true);
      }
    }
  });
});
