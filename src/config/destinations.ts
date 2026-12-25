import { toSafeExternalUrl } from '@/lib/url';

/**
 * Where each product lives. This is the only file to change when a product moves.
 *
 * `current` is an address where the product was seen to load; null means there is none to publish.
 * `proposedSubdomain` is a plan for a domain that is not registered yet. It is never linked.
 */
export const PRODUCT_DESTINATIONS = {
  architect: {
    current: 'https://wanger-architect-public-preview.onrender.com/',
    proposedSubdomain: 'architect',
  },
  academy: { current: null, proposedSubdomain: 'academy' },
  // The repository was renamed to Wanger-medtrack, so the old address returns 404. The page at the
  // new address is blank, because its files are still requested from the old one (25 December 2026).
  medtrack: { current: null, proposedSubdomain: 'medtrack' },
  couples: { current: null, proposedSubdomain: 'couples' },
  hub: { current: null, proposedSubdomain: 'hub' },
  platform: { current: null, proposedSubdomain: 'platform' },
} as const satisfies Record<string, { current: string | null; proposedSubdomain: string }>;

export type ProductId = keyof typeof PRODUCT_DESTINATIONS;

export function getProductUrl(id: ProductId): string | null {
  return toSafeExternalUrl(PRODUCT_DESTINATIONS[id].current);
}
