const PRIVATE_HOST =
  /^(localhost|0\.0\.0\.0|127\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.|\[)|\.(local|internal|test|invalid|localhost)$/i;

/**
 * Returns the normalized URL when it is safe to publish as an external link, otherwise null.
 * Only public https addresses without embedded credentials are accepted.
 */
export function toSafeExternalUrl(value: string | null | undefined): string | null {
  if (!value || !URL.canParse(value)) return null;
  const url = new URL(value);
  if (url.protocol !== 'https:') return null;
  if (url.username || url.password) return null;
  if (PRIVATE_HOST.test(url.hostname) || !url.hostname.includes('.')) return null;
  return url.href;
}

/** Accepts only a bare https origin such as https://www.example.com. */
export function toSiteOrigin(value: string | null | undefined): string | null {
  const safe = toSafeExternalUrl(value?.trim());
  if (!safe) return null;
  const url = new URL(safe);
  return url.pathname === '/' && !url.search && !url.hash ? url.origin : null;
}
