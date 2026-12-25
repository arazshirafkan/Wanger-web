import type { Product } from './types';

export const medtrack: Product = {
  id: 'medtrack',
  slug: 'medtrack',
  name: 'Wanger MedTrack',
  category: 'health',
  status: 'beta',
  statusNote: {
    en: 'A beta is online for evaluation. It is not ready for real health information.',
    fa: 'نسخه‌ی آزمایشی برای ارزیابی در دسترس است، اما هنوز برای ثبت اطلاعات واقعی سلامت آماده نیست.',
  },
  summary: {
    en: 'Medication schedules, reminders and personal health records under your own control.',
    fa: 'برنامه‌ی دارویی، یادآوری و پرونده‌ی سلامت شخصی، در اختیار خودتان.',
  },
  overview: {
    en: 'Wanger MedTrack helps people organize medication routines and personal health records. It records what the user reports and never guesses whether a dose was taken.',
    fa: 'Wanger MedTrack به افراد کمک می‌کند برنامه‌ی دارویی و پرونده‌ی سلامت شخصی خود را مرتب نگه دارند. این برنامه فقط آنچه را کاربر گزارش می‌دهد ثبت می‌کند و هرگز درباره‌ی مصرف شدن یک نوبت دارو حدس نمی‌زند.',
  },
  purpose: {
    en: 'Following a treatment plan is hard to do from memory. MedTrack keeps the plan, the reminders and the history together, and leaves medical decisions to the patient and their clinician.',
    fa: 'پیروی از برنامه‌ی درمان با تکیه بر حافظه دشوار است. MedTrack برنامه، یادآوری‌ها و سابقه را کنار هم نگه می‌دارد و تصمیم پزشکی را به بیمار و پزشک او می‌سپارد.',
  },
  features: [
    {
      title: { en: 'Medication schedules', fa: 'برنامه‌ی دارویی' },
      description: {
        en: 'Create, edit and archive medications, with versioned daily schedules and a full dose history.',
        fa: 'ثبت، ویرایش و بایگانی داروها با برنامه‌ی روزانه‌ی نسخه‌بندی‌شده و سابقه‌ی کامل نوبت‌ها.',
      },
    },
    {
      title: { en: 'Opt-in reminders', fa: 'یادآوری اختیاری' },
      description: {
        en: 'Web notifications that repeat every five minutes until a dose status is recorded.',
        fa: 'اعلان‌های وب که تا ثبت وضعیت نوبت، هر پنج دقیقه تکرار می‌شوند.',
      },
    },
    {
      title: { en: 'Caregiver sharing', fa: 'اشتراک با مراقب' },
      description: {
        en: 'Read-only access limited to chosen records, with an expiry date and a way to revoke it.',
        fa: 'دسترسی فقط‌خواندنی به بخش‌های انتخاب‌شده، با تاریخ انقضا و امکان لغو.',
      },
    },
    {
      title: { en: 'Reports, export and deletion', fa: 'گزارش، خروجی و حذف' },
      description: {
        en: 'A descriptive 30-day report as CSV or print, a full data export and account deletion.',
        fa: 'گزارش توصیفی ۳۰ روزه به‌صورت CSV یا چاپی، خروجی کامل داده‌ها و حذف حساب.',
      },
    },
  ],
  architecture: {
    en: [
      'React and TypeScript web app that can be installed on a phone.',
      'Its own Supabase project, with row-level security on every application table.',
      'Google sign-in using the PKCE flow.',
      'A native iOS app with system alarms is being prepared and is not released.',
    ],
    fa: [
      'برنامه‌ی وب React و TypeScript با امکان نصب روی گوشی.',
      'پروژه‌ی Supabase اختصاصی با امنیت سطح ردیف در همه‌ی جدول‌های برنامه.',
      'ورود با Google با استفاده از جریان PKCE.',
      'برنامه‌ی بومی iOS با هشدار سیستمی در دست آماده‌سازی است و هنوز منتشر نشده.',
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
      'Do not enter real health information yet. Security, backup and privacy checks are still open.',
      'MedTrack is an organizational tool, not a medical device. It does not diagnose, prescribe or advise on doses.',
      'The interface is currently in Persian only.',
    ],
    fa: [
      'هنوز اطلاعات واقعی سلامت را وارد نکنید. بخشی از بررسی‌های امنیت، پشتیبان‌گیری و حریم خصوصی باقی مانده است.',
      'MedTrack ابزاری برای نظم‌دهی است، نه تجهیزات پزشکی. این برنامه تشخیص نمی‌دهد، نسخه نمی‌نویسد و درباره‌ی مقدار دارو توصیه نمی‌کند.',
      'رابط کاربری در حال حاضر فقط فارسی است.',
    ],
  },
  languages: ['fa'],
  accessLabel: { en: 'Open the beta', fa: 'باز کردن نسخه‌ی آزمایشی' },
  repositoryUrl: 'https://github.com/arazshirafkan/wanger-medtrack',
  documentation: {
    url: 'https://github.com/arazshirafkan/wanger-medtrack#readme',
    label: { en: 'Project documentation', fa: 'مستندات پروژه (انگلیسی)' },
  },
  support: null,
  privacyPolicyUrl: {
    en: 'https://arazshirafkan.github.io/wanger-medtrack/privacy.html',
    fa: 'https://arazshirafkan.github.io/wanger-medtrack/privacy.html',
  },
  image: {
    name: { en: 'medtrack', fa: 'medtrack' },
    alt: {
      en: 'Sign-in screen of Wanger MedTrack in Persian, with a single button to continue with Google.',
      fa: 'صفحه‌ی ورود Wanger MedTrack با یک دکمه برای ادامه با Google.',
    },
    caption: {
      en: 'The beta sign-in screen, in Persian, captured on 25 December 2026.',
      fa: 'صفحه‌ی ورود نسخه‌ی آزمایشی، ثبت‌شده در ۴ دی ۱۴۰۵.',
    },
    width: 1280,
    height: 800,
  },
  lastVerified: '2026-12-25',
};
