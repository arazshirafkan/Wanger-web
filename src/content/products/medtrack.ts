import type { Product } from './types';

export const medtrack: Product = {
  id: 'medtrack',
  slug: 'medtrack',
  name: 'Wanger MedTrack',
  category: 'health',
  status: 'in-development',
  statusNote: {
    en: 'Offline at the moment, and not ready for real health information.',
    fa: 'فعلاً در دسترس نیست و برای اطلاعات واقعی سلامت هم آماده نشده است.',
  },
  summary: {
    en: 'A tool in development for medication schedules, reminders and personal health records.',
    fa: 'ابزاری در دست توسعه برای برنامه‌ی دارویی، یادآوری و پرونده‌ی سلامت شخصی.',
  },
  overview: {
    en: 'Wanger MedTrack is designed to help people organize medication routines and personal health records. It records what the user reports and never guesses whether a dose was taken.',
    fa: 'Wanger MedTrack برای نظم دادن به برنامه‌ی دارویی و پرونده‌ی سلامت شخصی طراحی شده است. فقط آنچه کاربر گزارش می‌کند را ثبت می‌کند و هرگز درباره‌ی مصرف شدن دارو حدس نمی‌زند.',
  },
  purpose: {
    en: 'Following a treatment plan is hard to do from memory. MedTrack keeps the plan, the reminders and the history together, and leaves medical decisions to the patient and their clinician.',
    fa: 'پیروی از برنامه‌ی درمان با تکیه بر حافظه دشوار است. MedTrack برنامه، یادآوری‌ها و سابقه را کنار هم نگه می‌دارد و تصمیم پزشکی را به بیمار و پزشک او می‌سپارد.',
  },
  features: [
    {
      status: 'built',
      title: { en: 'Medication schedules', fa: 'برنامه‌ی دارویی' },
      description: {
        en: 'Create, edit and archive medications, with versioned daily schedules and a history of the doses you report.',
        fa: 'ثبت، ویرایش و بایگانی داروها، با برنامه‌ی روزانه‌ی نسخه‌بندی‌شده و تاریخچه‌ی نوبت‌هایی که خودتان گزارش می‌کنید.',
      },
    },
    {
      status: 'built',
      title: { en: 'Opt-in reminders', fa: 'یادآوری اختیاری' },
      description: {
        en: 'Web notifications that repeat every five minutes until a dose status is recorded. Delivery is never guaranteed.',
        fa: 'اعلان وب که تا ثبت وضعیت دارو هر پنج دقیقه تکرار می‌شود. رسیدن اعلان هرگز تضمین‌شده نیست.',
      },
    },
    {
      status: 'in-development',
      title: { en: 'Caregiver sharing', fa: 'اشتراک با مراقب' },
      description: {
        en: 'Read-only access to chosen records, with an expiry date. The database rules pass their tests; the full flow has not been tried with two real accounts.',
        fa: 'دسترسی فقط‌خواندنی به بخش‌های انتخاب‌شده با تاریخ انقضا. قواعد پایگاه داده آزموده شده‌اند، اما کل مسیر با دو حساب واقعی امتحان نشده است.',
      },
    },
    {
      status: 'in-development',
      title: { en: 'Reports, export and deletion', fa: 'گزارش، خروجی و حذف' },
      description: {
        en: 'A 30-day report as CSV or print, a data export without the original document files, and account deletion. None has been confirmed on the live service.',
        fa: 'گزارش ۳۰ روزه به‌صورت CSV یا چاپی، خروجی داده بدون فایل اصلی مدارک، و حذف حساب. هیچ‌کدام روی سرویس واقعی تأیید نشده‌اند.',
      },
    },
    {
      status: 'in-development',
      title: { en: 'Alarms on iPhone', fa: 'هشدار روی آیفون' },
      description: {
        en: 'A native iOS app with system alarms is written in part. It has not been tested on a device or released.',
        fa: 'بخشی از یک برنامه‌ی بومی iOS با هشدار سیستمی نوشته شده است، اما روی دستگاه واقعی آزموده و منتشر نشده.',
      },
    },
  ],
  architecture: {
    en: [
      'React and TypeScript web app that can be installed on a phone.',
      'Its own Supabase project, with row-level security on every application table.',
      'Google sign-in using the PKCE flow.',
    ],
    fa: [
      'برنامه‌ی وب React و TypeScript با امکان نصب روی گوشی.',
      'پروژه‌ی Supabase اختصاصی با امنیت سطح ردیف در همه‌ی جدول‌های برنامه.',
      'ورود با Google با استفاده از جریان PKCE.',
    ],
  },
  stack: {
    interface: { en: 'Web app', fa: 'برنامه‌ی وب' },
    signIn: { en: 'Google', fa: 'Google' },
    server: { en: 'Supabase functions', fa: 'توابع Supabase' },
    database: { en: 'PostgreSQL', fa: 'PostgreSQL' },
  },
  limitations: {
    en: [
      'Do not enter real health information. Security, backup and privacy checks are still open.',
      'MedTrack is an organizational tool, not a medical device. It does not diagnose, prescribe or advise on doses, and must not be relied on as the only reminder.',
      'The app moved to a new address and does not load there yet.',
      'The interface is currently in Persian only.',
    ],
    fa: [
      'اطلاعات واقعی سلامت را وارد نکنید. بخشی از بررسی‌های امنیت، پشتیبان‌گیری و حریم خصوصی باقی مانده است.',
      'MedTrack ابزاری برای نظم‌دهی است، نه تجهیزات پزشکی. این برنامه تشخیص نمی‌دهد، نسخه نمی‌نویسد، درباره‌ی مقدار دارو توصیه نمی‌کند و نباید تنها یادآور شما باشد.',
      'برنامه به نشانی تازه‌ای منتقل شده و هنوز در آنجا باز نمی‌شود.',
      'رابط کاربری در حال حاضر فقط فارسی است.',
    ],
  },
  languages: ['fa'],
  // Off until the app loads at its new address. See docs/architecture/product-registry.md.
  accessLabel: null,
  repositoryUrl: 'https://github.com/arazshirafkan/wanger-medtrack',
  documentation: {
    url: 'https://github.com/arazshirafkan/wanger-medtrack#readme',
    label: { en: 'Project documentation', fa: 'مستندات پروژه (انگلیسی)' },
  },
  support: null,
  privacyPolicyUrl: {
    en: 'https://arazshirafkan.github.io/Wanger-medtrack/privacy.html',
    fa: 'https://arazshirafkan.github.io/Wanger-medtrack/privacy.html',
  },
  image: {
    name: { en: 'medtrack', fa: 'medtrack' },
    alt: {
      en: 'Sign-in screen of Wanger MedTrack in Persian, with a single button to continue with Google.',
      fa: 'صفحه‌ی ورود Wanger MedTrack با یک دکمه برای ادامه با Google.',
    },
    caption: {
      en: 'The sign-in screen, in Persian, captured on 25 December 2026 before the address changed.',
      fa: 'صفحه‌ی ورود به فارسی، ثبت‌شده در ۴ دی ۱۴۰۵ پیش از تغییر نشانی.',
    },
    width: 1280,
    height: 800,
  },
  lastVerified: '2026-12-25',
};
