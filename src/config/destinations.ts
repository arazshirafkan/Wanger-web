import { toSafeExternalUrl } from '@/lib/url';

/**
 * Where each product lives. This is the only file to change when a product moves.
 *
 * `current` is an address that was opened and checked; null means there is none to publish.
 * `proposedSubdomain` is a plan for a domain that is not registered yet. It is never linked.
 */
export const PRODUCT_DESTINATIONS = {
  architect: {
    current: 'https://wanger-architect-public-preview.onrender.com/',
    proposedSubdomain: 'architect',
  },
  academy: { current: null, proposedSubdomain: 'academy' },
  medtrack: {
    current: 'https://arazshirafkan.github.io/wanger-medtrack/',
    proposedSubdomain: 'medtrack',
  },
  couples: { current: null, proposedSubdomain: 'couples' },
  hub: { current: null, proposedSubdomain: 'hub' },
  platform: { current: null, proposedSubdomain: 'platform' },
} as const satisfies Record<string, { current: string | null; proposedSubdomain: string }>;

export type ProductId = keyof typeof PRODUCT_DESTINATIONS;

export function getProductUrl(id: ProductId): string | null {
  return toSafeExternalUrl(PRODUCT_DESTINATIONS[id].current);
}
