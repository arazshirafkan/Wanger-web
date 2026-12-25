import type { Product } from './types';

export const platform: Product = {
  id: 'platform',
  slug: 'platform',
  name: 'Wanger Platform',
  category: 'infrastructure',
  status: 'planned',
  statusNote: {
    en: 'Planned. No software has been written yet.',
    fa: 'در مرحله‌ی برنامه‌ریزی است و هنوز نرم‌افزاری برای آن نوشته نشده.',
  },
  summary: {
    en: 'The planned home for shared identity, public APIs and developer tools.',
    fa: 'جایگاه برنامه‌ریزی‌شده برای هویت مشترک، API عمومی و ابزار توسعه‌دهندگان.',
  },
  overview: {
    en: 'Wanger Platform is the name reserved for the shared services that products and outside developers may use in future. Its repository exists and is still empty.',
    fa: 'Wanger Platform نامی است که برای سرویس‌های مشترک آینده در نظر گرفته شده؛ سرویس‌هایی که محصولات و توسعه‌دهندگان بیرونی بتوانند از آن‌ها استفاده کنند. مخزن آن ایجاد شده و هنوز خالی است.',
  },
  purpose: {
    en: 'If products are to share an identity or open an API, those services need a home of their own with clear security boundaries.',
    fa: 'اگر قرار باشد محصولات هویت مشترک داشته باشند یا API ارائه دهند، این سرویس‌ها به جایگاهی مستقل با مرزهای امنیتی روشن نیاز دارند.',
  },
  features: [],
  architecture: { en: [], fa: [] },
  stack: null,
  limitations: {
    en: ['Scope and timing are not decided. Plans described on this site can change.'],
    fa: ['دامنه و زمان‌بندی آن قطعی نیست و برنامه‌های گفته‌شده در این سایت ممکن است تغییر کنند.'],
  },
  languages: [],
  accessLabel: null,
  repositoryUrl: null,
  documentation: null,
  support: null,
  privacyPolicyUrl: null,
  image: null,
  lastVerified: '2026-12-25',
};
