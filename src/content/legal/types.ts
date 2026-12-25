import type { Localized } from '@/config/languages';

export interface LegalSection {
  /** Stable anchor, used in links to a section. */
  readonly id: string;
  readonly heading: Localized;
  readonly paragraphs: Localized<readonly string[]>;
}

export interface LegalDocument {
  readonly id: 'privacy' | 'terms' | 'cookies';
  readonly title: Localized;
  readonly description: Localized;
  readonly updated: string;
  readonly sections: readonly LegalSection[];
}
