import { toEmailAddress } from '@/lib/email';
import { toSiteOrigin } from '@/lib/url';

export interface SiteConfig {
  /** Production origin, or null until a domain is connected. Drives canonical, sitemap and OG URLs. */
  readonly siteUrl: string | null;
  /** False on every build that is not explicitly the production one. */
  readonly allowIndexing: boolean;
  readonly contactEmail: string | null;
  readonly securityEmail: string | null;
  /** Public dashboard origin; null until the Platform dashboard is deployed. */
  readonly platformDashboardUrl: string | null;
}

interface SiteEnvironment {
  readonly VITE_SITE_URL?: string | undefined;
  readonly VITE_ALLOW_INDEXING?: string | undefined;
  readonly VITE_CONTACT_EMAIL?: string | undefined;
  readonly VITE_SECURITY_EMAIL?: string | undefined;
  readonly VITE_PLATFORM_DASHBOARD_URL?: string | undefined;
}

function read<T>(name: string, value: string | undefined, parse: (v: string) => T | null) {
  if (!value?.trim()) return null;
  const parsed = parse(value);
  // A wrong value must stop the build, not silently publish a site with a broken setting.
  if (parsed === null) throw new Error(`${name} is set but not valid. See .env.example.`);
  return parsed;
}

export function readSiteConfig(env: SiteEnvironment): SiteConfig {
  const siteUrl = read('VITE_SITE_URL', env.VITE_SITE_URL, toSiteOrigin);
  const allowIndexing = env.VITE_ALLOW_INDEXING === 'true';
  if (allowIndexing && !siteUrl) {
    throw new Error('VITE_ALLOW_INDEXING requires VITE_SITE_URL. See .env.example.');
  }
  return {
    siteUrl,
    allowIndexing,
    contactEmail: read('VITE_CONTACT_EMAIL', env.VITE_CONTACT_EMAIL, toEmailAddress),
    securityEmail: read('VITE_SECURITY_EMAIL', env.VITE_SECURITY_EMAIL, toEmailAddress),
    platformDashboardUrl: read(
      'VITE_PLATFORM_DASHBOARD_URL',
      env.VITE_PLATFORM_DASHBOARD_URL,
      toSiteOrigin,
    ),
  };
}

export const siteConfig = readSiteConfig(import.meta.env);
