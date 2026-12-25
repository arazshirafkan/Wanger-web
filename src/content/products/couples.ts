import type { Product } from './types';

export const couples: Product = {
  id: 'couples',
  slug: 'couples',
  name: 'Wanger Couples',
  category: 'relationships',
  status: 'in-development',
  statusNote: {
    en: 'Not ready for private or sensitive information. It has no personal sign-in.',
    fa: 'برای اطلاعات خصوصی یا حساس آماده نیست و ورود شخصی ندارد.',
  },
  summary: {
    en: 'A shared space in Telegram, in development, for two people to share moods, dates and memories.',
    fa: 'فضایی مشترک در تلگرام و در دست توسعه، تا دو نفر حال‌وهوا، تاریخ‌ها و خاطره‌ها را با هم داشته باشند.',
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
      status: 'in-development',
      title: { en: 'Status and mood', fa: 'وضعیت و حال‌وهوا' },
      description: {
        en: 'Share a mood, an activity and a short note, which the bot passes on to your partner.',
        fa: 'حال‌وهوا، فعالیت و یک یادداشت کوتاه را به اشتراک بگذارید تا ربات آن را به شریک شما برساند.',
      },
    },
    {
      status: 'in-development',
      title: { en: 'Important dates', fa: 'تاریخ‌های مهم' },
      description: {
        en: 'Birthdays and anniversaries, with reminders a week before, a day before and on the day.',
        fa: 'تولدها و سالگردها، با یادآوری یک هفته قبل، یک روز قبل و در همان روز.',
      },
    },
    {
      status: 'in-development',
      title: { en: 'Daily question', fa: 'پرسش روزانه' },
      description: {
        en: 'One question a day. The bot shows the answers once both people have replied.',
        fa: 'هر روز یک پرسش. ربات پاسخ‌ها را وقتی نشان می‌دهد که هر دو نفر جواب داده باشند.',
      },
    },
    {
      status: 'in-development',
      title: { en: 'Shared diary', fa: 'دفترچه‌ی مشترک' },
      description: {
        en: 'Entries that both partners can read and add to.',
        fa: 'یادداشت‌هایی که هر دو نفر می‌توانند بخوانند و به آن اضافه کنند.',
      },
    },
    {
      status: 'planned',
      title: { en: 'Personal sign-in', fa: 'ورود شخصی' },
      description: {
        en: 'Today the pairing link is the only key to a couple’s space. Accounts for each person are not built.',
        fa: 'امروز پیوند دونفره تنها کلید فضای مشترک است. حساب جداگانه برای هر نفر ساخته نشده.',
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
    signIn: { en: 'None, one shared link', fa: 'ندارد، یک پیوند مشترک' },
    server: { en: 'Python bot', fa: 'ربات پایتون' },
    database: { en: 'PostgreSQL', fa: 'PostgreSQL' },
  },
  limitations: {
    en: [
      'Do not enter private or sensitive information. That includes the optional menstrual-cycle tracking, which is health information.',
      'There is no personal sign-in. Anyone who has the link to a couple’s space can read and change what is in it, and a link can be forwarded.',
      'You cannot delete the shared space and all of its data yourself.',
      'The Mini App and bot have no automated tests, and we have not confirmed that they work in public.',
      'The app interface is in English and the bot writes in Persian.',
    ],
    fa: [
      'اطلاعات خصوصی یا حساس وارد نکنید. ثبت اختیاری چرخه‌ی قاعدگی هم شامل همین هشدار است، چون اطلاعات سلامت است.',
      'ورود شخصی وجود ندارد. هر کسی که پیوند فضای مشترک را داشته باشد می‌تواند محتوای آن را بخواند و تغییر دهد؛ پیوند هم قابل فرستادن برای دیگران است.',
      'خودتان نمی‌توانید فضای مشترک و همه‌ی داده‌های آن را حذف کنید.',
      'مینی‌اپ و ربات آزمون خودکار ندارند و کارکرد عمومی آن‌ها را تأیید نکرده‌ایم.',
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
