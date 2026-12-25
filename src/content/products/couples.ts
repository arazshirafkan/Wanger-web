import type { Product } from './types';

export const couples: Product = {
  id: 'couples',
  slug: 'couples',
  name: 'Wanger Couples',
  category: 'relationships',
  status: 'in-development',
  statusNote: {
    en: 'The Telegram Mini App and bot exist in code. A public address has not been confirmed.',
    fa: 'کد مینی‌اپ و ربات تلگرام آماده است، اما نشانی عمومی آن هنوز تأیید نشده.',
  },
  summary: {
    en: 'A private space in Telegram where two people share moods, dates and memories.',
    fa: 'فضایی خصوصی در تلگرام برای دو نفر؛ حال‌وهوا، تاریخ‌های مهم و خاطره‌ها.',
  },
  overview: {
    en: 'Wanger Couples pairs a Telegram Mini App with a bot. The app holds the shared space, and the bot delivers reminders and a daily question to both partners.',
    fa: 'Wanger Couples از یک مینی‌اپ تلگرام و یک ربات تشکیل شده است. فضای مشترک در مینی‌اپ قرار دارد و ربات، یادآوری‌ها و پرسش روزانه را برای هر دو نفر می‌فرستد.',
  },
  purpose: {
    en: 'Small signals matter in a relationship. Couples gives two people a simple way to say how they are, remember what matters and answer one question together each day.',
    fa: 'نشانه‌های کوچک در رابطه اهمیت دارند. Couples راهی ساده برای دو نفر است تا حالشان را بگویند، چیزهای مهم را به یاد داشته باشند و هر روز به یک پرسش مشترک پاسخ دهند.',
  },
  features: [
    {
      title: { en: 'Status and mood', fa: 'وضعیت و حال‌وهوا' },
      description: {
        en: 'Share a mood, an activity and a short note. The bot tells your partner.',
        fa: 'حال‌وهوا، فعالیت و یک یادداشت کوتاه را به اشتراک بگذارید تا ربات به شریکتان خبر بدهد.',
      },
    },
    {
      title: { en: 'Important dates', fa: 'تاریخ‌های مهم' },
      description: {
        en: 'Birthdays and anniversaries, with reminders a week before, a day before and on the day.',
        fa: 'تولدها و سالگردها با یادآوری یک هفته قبل، یک روز قبل و در همان روز.',
      },
    },
    {
      title: { en: 'Daily question', fa: 'پرسش روزانه' },
      description: {
        en: 'One question a day. Answers stay hidden until both people have replied.',
        fa: 'هر روز یک پرسش. پاسخ‌ها تا وقتی هر دو نفر جواب نداده‌اند پنهان می‌مانند.',
      },
    },
    {
      title: { en: 'Shared diary', fa: 'دفترچه‌ی مشترک' },
      description: {
        en: 'Entries that both partners can read and add to.',
        fa: 'یادداشت‌هایی که هر دو نفر می‌توانند بخوانند و به آن اضافه کنند.',
      },
    },
  ],
  architecture: {
    en: [
      'Static Telegram Mini App with a separate Python bot.',
      'Its own Supabase database, separate from every other Wanger product.',
    ],
    fa: [
      'مینی‌اپ ایستای تلگرام با یک ربات پایتون جداگانه.',
      'پایگاه داده‌ی Supabase اختصاصی و جدا از دیگر محصولات Wanger.',
    ],
  },
  stack: {
    interface: { en: 'Telegram Mini App', fa: 'مینی‌اپ تلگرام' },
    signIn: { en: 'Private pairing link', fa: 'پیوند خصوصی دونفره' },
    server: { en: 'Python bot', fa: 'ربات پایتون' },
    database: { en: 'PostgreSQL', fa: 'PostgreSQL' },
  },
  limitations: {
    en: [
      'Individual account sign-in is not implemented. The link to a couple’s space must be kept secret.',
      'Avoid storing highly sensitive information until account access controls are in place.',
      'The app interface is in English and the bot writes in Persian.',
    ],
    fa: [
      'ورود با حساب شخصی هنوز پیاده‌سازی نشده است. پیوند فضای مشترک باید محرمانه بماند.',
      'تا زمان آماده شدن کنترل دسترسی حساب‌ها، اطلاعات بسیار حساس را ذخیره نکنید.',
      'رابط برنامه انگلیسی است و ربات به فارسی پیام می‌دهد.',
    ],
  },
  languages: ['en', 'fa'],
  accessLabel: null,
  repositoryUrl: 'https://github.com/arazshirafkan/wanger-couples',
  documentation: null,
  support: null,
  privacyPolicyUrl: null,
  image: null,
  lastVerified: '2026-12-25',
};
