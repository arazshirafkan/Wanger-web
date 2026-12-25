import type { ProductId } from '@/config/destinations';
import type { Language, Localized } from '@/config/languages';

export const PRODUCT_STATUSES = [
  'planned',
  'in-development',
  'beta',
  'live',
  'maintenance',
] as const;
export type ProductStatus = (typeof PRODUCT_STATUSES)[number];

export const PRODUCT_CATEGORIES = [
  'design-construction',
  'education-media',
  'health',
  'relationships',
  'infrastructure',
] as const;
export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export interface ProductFeature {
  readonly title: Localized;
  readonly description: Localized;
}

export interface ProductImage {
  /** File name without size and extension, in public/images/products. */
  readonly name: Localized;
  readonly alt: Localized;
  readonly caption: Localized;
  readonly width: number;
  readonly height: number;
}

/** What each layer of the product is made of today. Drawn in the architecture diagram. */
export interface ProductStack {
  readonly interface: Localized;
  readonly signIn: Localized;
  readonly server: Localized;
  readonly database: Localized;
}

export interface ProductLink {
  readonly url: string;
  readonly label: Localized;
}

export interface Product {
  readonly id: ProductId;
  readonly slug: string;
  /** Product names are brand names and are not translated. */
  readonly name: string;
  readonly category: ProductCategory;
  readonly status: ProductStatus;
  /** One sentence: what the status means for a visitor today. */
  readonly statusNote: Localized;
  /** One sentence. The only short description; every list and card uses it. */
  readonly summary: Localized;
  readonly overview: Localized;
  readonly purpose: Localized;
  /** Only capabilities found in the product's own repository. */
  readonly features: readonly ProductFeature[];
  readonly architecture: Localized<readonly string[]>;
  readonly stack: ProductStack | null;
  /** What a visitor must know before relying on the product. */
  readonly limitations: Localized<readonly string[]>;
  /** Interface languages that exist today. */
  readonly languages: readonly Language[];
  /** Label of the access link. Required exactly when the product has a verified address. */
  readonly accessLabel: Localized | null;
  readonly repositoryUrl: string | null;
  readonly documentation: ProductLink | null;
  readonly support: ProductLink | null;
  /** The product may publish its policy at a different address for each language. */
  readonly privacyPolicyUrl: Localized | null;
  readonly image: ProductImage | null;
  /** ISO date on which the facts above were compared with the product's repository. */
  readonly lastVerified: string;
}
