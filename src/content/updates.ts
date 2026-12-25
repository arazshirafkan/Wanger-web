import type { Localized } from '@/config/languages';
import type { ProductId } from '@/config/destinations';

export const UPDATE_TYPES = [
  'announcement',
  'product-update',
  'technical-article',
  'release-notes',
] as const;
export type UpdateType = (typeof UPDATE_TYPES)[number];

export interface UpdateSection {
  readonly heading: Localized | null;
  readonly paragraphs: Localized<readonly string[]>;
}

export interface Update {
  readonly slug: string;
  readonly type: UpdateType;
  /** ISO date (YYYY-MM-DD). */
  readonly date: string;
  readonly productId: ProductId | null;
  readonly title: Localized;
  readonly summary: Localized;
  readonly sections: readonly UpdateSection[];
}

const entries: readonly Update[] = [
  {
    slug: 'website-preview',
    type: 'announcement',
    date: '2026-12-25',
    productId: null,
    title: {
      en: 'The Wanger website enters preview',
      fa: 'وب‌سایت Wanger وارد مرحله‌ی پیش‌نمایش شد',
    },
    summary: {
      en: 'One place to see every Wanger product, what it does and how finished it is.',
      fa: 'جایی برای دیدن همه‌ی محصولات Wanger، کاری که انجام می‌دهند و میزان آمادگی آن‌ها.',
    },
    sections: [
      {
        heading: null,
        paragraphs: {
          en: [
            'Until now, each Wanger product described itself in its own way and in its own place. This website puts them side by side, in English and Persian.',
            'The status of each product is checked against its own repository. When a project says it is not ready for real data, this site says the same.',
          ],
          fa: [
            'تا امروز هر محصول Wanger خودش را به شیوه‌ی خود و در جای خود معرفی می‌کرد. این وب‌سایت همه را به فارسی و انگلیسی کنار هم می‌آورد.',
            'وضعیت هر محصول از مخزن خود آن گرفته شده است. وقتی پروژه‌ای می‌گوید برای داده‌ی واقعی آماده نیست، این سایت هم همین را می‌گوید.',
          ],
        },
      },
      {
        heading: { en: 'What is still missing', fa: 'چه چیزی هنوز کم است' },
        paragraphs: {
          en: [
            'The site has no final address, no public mailbox and no reviewed legal text. Those will come before an official launch.',
          ],
          fa: [
            'سایت هنوز نشانی نهایی، صندوق ایمیل عمومی و متن حقوقی بازبینی‌شده ندارد. این‌ها پیش از راه‌اندازی رسمی آماده می‌شوند.',
          ],
        },
      },
    ],
  },
  {
    slug: 'why-separate-stacks',
    type: 'technical-article',
    date: '2026-12-25',
    productId: null,
    title: {
      en: 'Why every Wanger product has its own database',
      fa: 'چرا هر محصول Wanger پایگاه داده‌ی خودش را دارد',
    },
    summary: {
      en: 'Sharing one database looks efficient until the first incident. Here is the trade-off we chose.',
      fa: 'پایگاه داده‌ی مشترک تا پیش از نخستین حادثه به‌صرفه به نظر می‌رسد. این انتخاب ما و هزینه‌ی آن است.',
    },
    sections: [
      {
        heading: { en: 'The tempting option', fa: 'گزینه‌ی وسوسه‌انگیز' },
        paragraphs: {
          en: [
            'With several products under one name, a single database is the obvious shortcut. One place for users, one backup, one bill.',
            'The problem is what else becomes shared. A mistake in a diary feature could expose a medication record. A slow query in one product would slow down all of them.',
          ],
          fa: [
            'وقتی چند محصول زیر یک نام هستند، یک پایگاه داده‌ی واحد میان‌بر روشنی است: یک جا برای کاربران، یک پشتیبان و یک هزینه.',
            'مشکل، چیزهای دیگری است که هم‌زمان مشترک می‌شوند. اشتباهی در بخش دفترچه‌ی یک برنامه می‌تواند پرونده‌ی دارویی کسی را فاش کند و یک پرس‌وجوی کند در یک محصول، همه را کند می‌کند.',
          ],
        },
      },
      {
        heading: { en: 'What we do instead', fa: 'کاری که به‌جای آن می‌کنیم' },
        paragraphs: {
          en: [
            'Each product owns its data. MedTrack and Couples are built for separate Supabase projects, Architect has its own PostgreSQL database, and the Academy Engine keeps everything in a local file.',
            'When products need something in common, such as plans or usage limits, they will ask the Hub through an API that identifies the caller and limits what it can do.',
          ],
          fa: [
            'هر محصول مالک داده‌ی خودش است. MedTrack و Couples برای پروژه‌های جداگانه‌ی Supabase ساخته شده‌اند، Architect پایگاه داده‌ی PostgreSQL خودش را دارد و Academy Engine همه‌چیز را در یک پرونده‌ی محلی نگه می‌دارد.',
            'هر جا محصولات به چیز مشترکی مانند پلن یا سقف مصرف نیاز داشته باشند، آن را از Hub می‌پرسند؛ از راه API‌ای که درخواست‌کننده را می‌شناسد و دسترسی‌اش را محدود می‌کند.',
          ],
        },
      },
      {
        heading: { en: 'What it costs', fa: 'هزینه‌ی این انتخاب' },
        paragraphs: {
          en: [
            'Some work is repeated, and people who use two products sign in twice. We accept that for now. A shared identity is planned, but only once it can be done without joining the data behind it.',
          ],
          fa: [
            'بخشی از کار تکرار می‌شود و کسی که از دو محصول استفاده می‌کند باید دو بار وارد شود. فعلاً این را می‌پذیریم. هویت مشترک در برنامه هست، اما فقط زمانی که بتوان آن را بدون یکی کردن داده‌ها ارائه داد.',
          ],
        },
      },
    ],
  },
  {
    slug: 'architect-0-1-0-beta-1',
    type: 'release-notes',
    date: '2026-12-24',
    productId: 'architect',
    title: {
      en: 'Wanger Architect 0.1.0-beta.1',
      fa: 'انتشار Wanger Architect 0.1.0-beta.1',
    },
    summary: {
      en: 'A public preview page, a feedback route and opt-in analytics. Sign-in stays closed.',
      fa: 'صفحه‌ی پیش‌نمایش عمومی، مسیر بازخورد و آمار اختیاری. ورود همچنان بسته است.',
    },
    sections: [
      {
        heading: { en: 'Added', fa: 'افزوده‌شده' },
        paragraphs: {
          en: [
            'Preview and privacy pages in English and Persian.',
            'Public forms for bug reports and feature requests.',
            'Page-category analytics that are off by default and store daily totals only.',
          ],
          fa: [
            'صفحه‌های پیش‌نمایش و حریم خصوصی به فارسی و انگلیسی.',
            'فرم‌های عمومی برای گزارش خطا و پیشنهاد قابلیت.',
            'آمار دسته‌بندی صفحه‌ها که به‌طور پیش‌فرض خاموش است و فقط مجموع روزانه را ذخیره می‌کند.',
          ],
        },
      },
      {
        heading: { en: 'Not included', fa: 'خارج از این نسخه' },
        paragraphs: {
          en: [
            'This is a source preview, not a finished application. Live sign-in, durable document storage, backup recovery and monitoring are still being verified.',
          ],
          fa: [
            'این یک پیش‌نمایش است، نه برنامه‌ی کامل. ورود واقعی، ذخیره‌سازی پایدار اسناد، بازیابی پشتیبان و پایش هنوز در حال بررسی است.',
          ],
        },
      },
    ],
  },
  {
    slug: 'medtrack-security-phase',
    type: 'product-update',
    date: '2026-12-23',
    productId: 'medtrack',
    title: {
      en: 'MedTrack prepares caregiver sharing and tighter data isolation',
      fa: 'آماده‌سازی اشتراک با مراقب و جداسازی دقیق‌تر داده در MedTrack',
    },
    summary: {
      en: 'The code for read-only, temporary sharing is written. MedTrack is still not for real health data.',
      fa: 'کد اشتراک فقط‌خواندنی و موقت نوشته شده است. MedTrack هنوز برای اطلاعات واقعی سلامت مناسب نیست.',
    },
    sections: [
      {
        heading: null,
        paragraphs: {
          en: [
            'MedTrack now has code for inviting a caregiver to see chosen records. The invitation must be accepted, always has an expiry date of no more than 365 days, and can be revoked.',
            'The rules are enforced in the database itself, not only in the interface, and pass automated tests with synthetic data. The feature is not confirmed for real use.',
          ],
          fa: [
            'کد دعوت از یک مراقب برای دیدن بخش‌های انتخاب‌شده اکنون در MedTrack نوشته شده است. دعوت باید پذیرفته شود، همیشه تاریخ انقضای حداکثر ۳۶۵ روزه دارد و قابل لغو است.',
            'این قواعد در خود پایگاه داده اعمال می‌شوند، نه فقط در رابط کاربری، و آزمون‌های خودکار آن‌ها با داده‌ی ساختگی موفق است. این قابلیت هنوز برای استفاده‌ی واقعی تأیید نشده.',
          ],
        },
      },
      {
        heading: { en: 'Still open', fa: 'کارهای باقی‌مانده' },
        paragraphs: {
          en: [
            'A live test with two separate accounts, a backup recovery exercise and a legal and privacy review remain. Until they are complete, MedTrack must not be used for real health information.',
          ],
          fa: [
            'آزمون زنده با دو حساب جداگانه، تمرین بازیابی پشتیبان و بازبینی حقوقی و حریم خصوصی باقی مانده است. تا پایان این کارها نباید از MedTrack برای اطلاعات واقعی سلامت استفاده شود.',
          ],
        },
      },
    ],
  },
];

/** Newest first. Entries with the same date keep the order above. */
export const updates: readonly Update[] = entries.toSorted((a, b) => b.date.localeCompare(a.date));

export function findUpdate(slug: string | undefined): Update | undefined {
  return updates.find((update) => update.slug === slug);
}
