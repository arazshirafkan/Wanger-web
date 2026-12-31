import type { Product } from './types';

export const platform: Product = {
  id: 'platform',
  slug: 'platform',
  name: 'Wanger Platform',
  category: 'infrastructure',
  status: 'in-development',
  statusNote: {
    en: 'The core API, dashboard and SDKs are implemented and tested. The service is not deployed, and no product is connected yet.',
    fa: 'هسته‌ی API، داشبورد و SDKها پیاده‌سازی و آزمایش شده‌اند؛ اما سرویس هنوز راه‌اندازی نشده و هیچ محصولی به آن متصل نیست.',
  },
  summary: {
    en: 'Shared identity, billing, product APIs and developer services for the independent Wanger products.',
    fa: 'زیرساخت مشترک هویت، اعتبار، API محصولات و خدمات توسعه‌دهندگان برای محصولات مستقل Wanger.',
  },
  overview: {
    en: 'Wanger Platform is a separate FastAPI service with a PostgreSQL database. It brings Wanger ID, product integration, billing and credits, notifications, support, status, analytics, configuration and developer services behind versioned APIs. A bilingual dashboard and Python and TypeScript SDKs are included.',
    fa: 'Wanger Platform سرویسی مستقل بر پایه‌ی FastAPI و پایگاه داده‌ی PostgreSQL است. Wanger ID، اتصال محصولات، اعتبار و صورت‌حساب، اعلان‌ها، پشتیبانی، وضعیت سرویس، تحلیل، تنظیمات و خدمات توسعه‌دهندگان را از طریق APIهای نسخه‌بندی‌شده ارائه می‌کند. داشبورد دوزبانه و ابزارهای توسعه برای پایتون و تایپ‌اسکریپت نیز دارد.',
  },
  purpose: {
    en: 'Products should be able to share accounts and infrastructure without sharing databases or becoming dependent on one another. The Platform provides explicit, authenticated API boundaries while each product keeps its own data and authorization decisions.',
    fa: 'محصولات باید بتوانند حساب و زیرساخت مشترک داشته باشند، بدون اینکه پایگاه داده‌شان را به اشتراک بگذارند یا به یکدیگر وابسته شوند. Platform مرزهای روشن و احراز هویت‌شده‌ی API را فراهم می‌کند و هر محصول داده‌ها و تصمیم‌های دسترسی خودش را نگه می‌دارد.',
  },
  features: [
    {
      status: 'built',
      title: {
        en: 'Wanger ID and account security',
        fa: 'Wanger ID و امنیت حساب',
      },
      description: {
        en: 'OpenID Connect sign-in with authorization code and PKCE, Google as an upstream provider, account and session management, consent and additional security factors.',
        fa: 'ورود OpenID Connect با جریان کد مجوزدهی و PKCE، اتصال به Google، مدیریت حساب و نشست، رضایت‌نامه و لایه‌های امنیتی تکمیلی.',
      },
    },
    {
      status: 'built',
      title: {
        en: 'Product APIs and Connect',
        fa: 'API محصولات و Connect',
      },
      description: {
        en: 'Product registry, scoped API keys, service authentication, signed webhooks and API usage records.',
        fa: 'فهرست محصولات، کلیدهای API محدودشده، احراز هویت سرویس‌ها، وب‌هوک‌های امضاشده و ثبت میزان استفاده از API.',
      },
    },
    {
      status: 'built',
      title: {
        en: 'Billing, plans and credits',
        fa: 'اعتبار، طرح‌ها و سهمیه‌ها',
      },
      description: {
        en: 'Plans, entitlements, quotas, promotions and an append-only credit ledger. A payment interface exists, but payment processing is not implemented.',
        fa: 'طرح‌ها، دسترسی‌ها، سهمیه‌ها، اعتبارهای تشویقی و دفترکل اعتبارِ فقط‌افزودنی. رابط پرداخت وجود دارد، اما پردازش واقعی پرداخت هنوز پیاده‌سازی نشده است.',
      },
    },
    {
      status: 'built',
      title: {
        en: 'Shared product operations',
        fa: 'خدمات مشترک محصولات',
      },
      description: {
        en: 'Notifications, support tickets, service status, declared-event analytics, feature configuration and developer application management.',
        fa: 'اعلان‌ها، درخواست‌های پشتیبانی، وضعیت سرویس، تحلیل رویدادهای تعریف‌شده، تنظیم قابلیت‌ها و مدیریت برنامه‌های توسعه‌دهندگان.',
      },
    },
    {
      status: 'built',
      title: {
        en: 'Python and TypeScript SDKs',
        fa: 'ابزارهای توسعه برای پایتون و تایپ‌اسکریپت',
      },
      description: {
        en: 'Client libraries and a published OpenAPI contract for products integrating through the Platform API.',
        fa: 'کتابخانه‌های کلاینت و قرارداد OpenAPI برای اتصال محصولات از طریق API پلتفرم.',
      },
    },
    {
      status: 'in-development',
      title: {
        en: 'Production deployment and first product integration',
        fa: 'راه‌اندازی عملیاتی و اتصال نخستین محصول',
      },
      description: {
        en: 'The implementation passes repository CI, but hosting, production secrets, database, mail and the first product connection still need to be configured and verified.',
        fa: 'پیاده‌سازی از آزمون‌های CI مخزن عبور می‌کند، اما میزبانی، کلیدهای محرمانه‌ی عملیاتی، پایگاه داده، ایمیل و اتصال نخستین محصول هنوز باید راه‌اندازی و بررسی شوند.',
      },
    },
  ],
  architecture: {
    en: [
      'One modular FastAPI application and PostgreSQL database, with strict module boundaries.',
      'OpenID Connect for users; scoped API keys or client-credentials tokens for product services.',
      'Independent product databases; cross-product access only through authenticated, versioned APIs.',
      'A bilingual React dashboard and Python and TypeScript SDKs.',
    ],
    fa: [
      'یک برنامه‌ی ماژولار FastAPI و پایگاه داده‌ی PostgreSQL با مرزهای مشخص میان ماژول‌ها.',
      'OpenID Connect برای کاربران و کلیدهای API محدودشده یا اعتبارنامه‌ی سرویس‌به‌سرویس برای ارتباط محصولات.',
      'پایگاه داده‌ی مستقل برای هر محصول؛ ارتباط میان محصولات فقط از طریق API احراز هویت‌شده و نسخه‌بندی‌شده.',
      'داشبورد React دوزبانه و SDKهای پایتون و TypeScript.',
    ],
  },
  stack: {
    interface: {
      en: 'Bilingual React dashboard and SDKs',
      fa: 'داشبورد React دوزبانه و SDKها',
    },
    signIn: {
      en: 'OpenID Connect and PKCE',
      fa: 'OpenID Connect و PKCE',
    },
    server: {
      en: 'Python and FastAPI',
      fa: 'Python و FastAPI',
    },
    database: {
      en: 'PostgreSQL',
      fa: 'PostgreSQL',
    },
  },
  limitations: {
    en: [
      'The service is not deployed. No production API, account or dashboard is currently available.',
      'No Wanger product is connected yet; existing product accounts and data have not been migrated.',
      'The billing module manages plans, quotas and credits, but does not process real payments.',
      'The Platform must not become a dependency for safety-critical or essential product functions.',
    ],
    fa: [
      'سرویس هنوز راه‌اندازی نشده است؛ در حال حاضر API، حساب یا داشبورد عملیاتی در دسترس نیست.',
      'هنوز هیچ محصول Wanger به آن متصل نشده و حساب‌ها و داده‌های محصولات موجود نیز منتقل نشده‌اند.',
      'ماژول Billing طرح‌ها، سهمیه‌ها و اعتبار را مدیریت می‌کند، اما پرداخت واقعی انجام نمی‌دهد.',
      'قابلیت‌های حیاتی و ضروری محصولات نباید به در دسترس بودن Platform وابسته شوند.',
    ],
  },
  languages: ['en', 'fa'],
  accessLabel: null,
  repositoryUrl: 'https://github.com/arazshirafkan/Wanger-platform',
  documentation: {
    url: 'https://github.com/arazshirafkan/Wanger-platform#readme',
    label: {
      en: 'Technical overview and setup',
      fa: 'معماری و راه‌اندازی فنی (انگلیسی)',
    },
  },
  support: {
    url: 'https://github.com/arazshirafkan/Wanger-platform/issues',
    label: {
      en: 'Platform issues',
      fa: 'مسائل و پیشنهادهای Platform',
    },
  },
  privacyPolicyUrl: null,
  image: null,
  lastVerified: '2026-12-31',
};
