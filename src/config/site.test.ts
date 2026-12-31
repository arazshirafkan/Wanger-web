import { describe, expect, it } from 'vitest';
import { readSiteConfig } from './site';

describe('Platform dashboard configuration', () => {
  it('leaves the account entry point disabled until a dashboard origin is configured', () => {
    expect(readSiteConfig({}).platformDashboardUrl).toBeNull();
  });

  it('accepts a public HTTPS origin', () => {
    expect(
      readSiteConfig({ VITE_PLATFORM_DASHBOARD_URL: 'https://account.wanger.uk' })
        .platformDashboardUrl,
    ).toBe('https://account.wanger.uk');
  });

  it('rejects insecure or non-origin dashboard URLs at build time', () => {
    expect(() =>
      readSiteConfig({ VITE_PLATFORM_DASHBOARD_URL: 'http://account.wanger.uk' }),
    ).toThrow('VITE_PLATFORM_DASHBOARD_URL is set but not valid');
    expect(() =>
      readSiteConfig({ VITE_PLATFORM_DASHBOARD_URL: 'https://account.wanger.uk/login' }),
    ).toThrow('VITE_PLATFORM_DASHBOARD_URL is set but not valid');
  });
});
