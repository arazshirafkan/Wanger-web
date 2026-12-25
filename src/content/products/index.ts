import { academy } from './academy';
import { architect } from './architect';
import { couples } from './couples';
import { hub } from './hub';
import { medtrack } from './medtrack';
import { platform } from './platform';
import type { Product, ProductStatus } from './types';

export type * from './types';
export { FEATURE_STATUSES, PRODUCT_CATEGORIES, PRODUCT_STATUSES } from './types';

/** Every product, in display order. */
export const products: readonly Product[] = [architect, medtrack, academy, couples, hub, platform];

export function findProduct(slug: string | undefined): Product | undefined {
  return products.find((product) => product.slug === slug);
}

/** Steps on the way to release. Maintenance happens after release, so it sits at the last step. */
const RELEASE_STAGE: Readonly<Record<ProductStatus, number>> = {
  planned: 1,
  'in-development': 2,
  beta: 3,
  live: 4,
  maintenance: 4,
};
export const RELEASE_STAGE_COUNT = 4;

export function getReleaseStage(status: ProductStatus): number {
  return RELEASE_STAGE[status];
}
