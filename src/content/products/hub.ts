import type { Product } from './types';

export const hub: Product = {
  id: 'hub',
  slug: 'hub',
  name: 'Wanger Hub',
  category: 'infrastructure',
  status: 'in-development',
  statusNote: {
    en: 'The first two of ten planned phases are written and pass their automated tests. It is not open to the public.',
    fa: 'دو فاز نخست از ده فاز برنامه نوشته شده و آزمون‌های خودکارشان موفق است. برای عموم باز نیست.',
  },
  summary: {
    en: 'A central service for plans, entitlements and health across independent Wanger products.',
    fa: 'سرویس مرکزی برای پلن‌ها، مجوزها و پایش سلامت محصولات مستقل Wanger.',
  },
  overview: {
    en: 'Wanger Hub is a backend service that other Wanger products can ask about users, plans and limits. Each product stays a separate service with its own code and data, and talks to the Hub only through an authenticated API.',
    fa: 'Wanger Hub یک سرویس پشتیبان است که دیگر محصولات Wanger می‌توانند درباره‌ی کاربران، پلن‌ها و محدودیت‌ها از آن بپرسند. هر محصول با کد و داده‌ی خودش مستقل می‌ماند و فقط از راه یک API احراز هویت‌شده با Hub ارتباط می‌گیرد.',
  },
  purpose: {
    en: 'Every product needs plans, usage limits and monitoring. Building these once, behind a clear contract, keeps products independent without repeating the same work.',
    fa: 'هر محصولی به پلن، محدودیت مصرف و پایش نیاز دارد. ساختن این بخش‌ها یک بار و پشت یک قرارداد روشن، محصولات را بدون دوباره‌کاری مستقل نگه می‌دارد.',
  },
  features: [
    {
      status: 'built',
      title: { en: 'Plans and entitlements', fa: 'پلن‌ها و مجوزها' },
      description: {
        en: 'Checks what a user may do in a product, including daily and monthly quotas.',
        fa: 'بررسی می‌کند هر کاربر در یک محصول چه کاری مجاز است، همراه با سهمیه‌ی روزانه و ماهانه.',
      },
    },
    {
      status: 'built',
      title: { en: 'Service identities', fa: 'هویت سرویس‌ها' },
      description: {
        en: 'Each product gets its own token with limited scopes, which can be rotated or revoked.',
        fa: 'هر محصول توکن خودش را با دسترسی محدود می‌گیرد و این توکن قابل تعویض یا لغو است.',
      },
    },
    {
      status: 'built',
      title: { en: 'Product health', fa: 'سلامت محصولات' },
      description: {
        en: 'Products send heartbeats, and the Hub marks a service that has gone silent.',
        fa: 'محصولات پیام سلامت می‌فرستند و Hub سرویسی را که ساکت شده علامت می‌زند.',
      },
    },
    {
      status: 'built',
      title: { en: 'Audit trail', fa: 'ثبت رویدادها' },
      description: {
        en: 'Administrative changes are written to a log that accepts new entries but no edits.',
        fa: 'تغییرات مدیریتی در گزارشی ثبت می‌شود که فقط ورودی تازه می‌پذیرد و ویرایش نمی‌شود.',
      },
    },
    {
      status: 'planned',
      title: { en: 'User bot, support and payments', fa: 'ربات کاربران، پشتیبانی و پرداخت' },
      description: {
        en: 'A Telegram bot, support tickets, feedback, payments and an admin panel are later phases.',
        fa: 'ربات تلگرام، تیکت پشتیبانی، بازخورد، پرداخت و پنل مدیریت در فازهای بعدی هستند.',
      },
    },
    {
      status: 'planned',
      title: { en: 'Connecting Wanger products', fa: 'اتصال محصولات Wanger' },
      description: {
        en: 'No product uses the Hub yet.',
        fa: 'هنوز هیچ محصولی از Hub استفاده نمی‌کند.',
      },
    },
  ],
  architecture: {
    en: [
      'Modular Python service (FastAPI) with PostgreSQL and Redis.',
      'Products never read the Hub database, and the Hub contains no product code.',
      'Next planned step: a Telegram bot for users, then support and feedback tools.',
    ],
    fa: [
      'سرویس ماژولار پایتون (FastAPI) با PostgreSQL و Redis.',
      'محصولات هرگز پایگاه داده‌ی Hub را نمی‌خوانند و Hub نیز کد هیچ محصولی را در خود ندارد.',
      'گام بعدی برنامه: ربات تلگرام برای کاربران و سپس ابزارهای پشتیبانی و بازخورد.',
    ],
  },
  stack: null,
  limitations: {
    en: ['No Wanger product is connected to the Hub yet.'],
    fa: ['هنوز هیچ محصول Wanger به Hub متصل نشده است.'],
  },
  languages: [],
  accessLabel: null,
  // The code is a folder inside a repository of unrelated bots, so it is not linked from here.
  repositoryUrl: null,
  documentation: null,
  support: null,
  privacyPolicyUrl: null,
  image: null,
  lastVerified: '2026-12-25',
};
