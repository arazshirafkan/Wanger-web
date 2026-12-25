import type { Product } from './types';

export const architect: Product = {
  id: 'architect',
  slug: 'architect',
  name: 'Wanger Architect',
  category: 'design-construction',
  status: 'in-development',
  statusNote: {
    en: 'A public preview page is online. The workspace itself is not open for sign-in yet.',
    fa: 'صفحه‌ی پیش‌نمایش عمومی در دسترس است، اما ورود به خود محیط کار هنوز باز نشده است.',
  },
  summary: {
    en: 'A bilingual workspace for architects: calculations, projects and documents in one place.',
    fa: 'محیط کار دوزبانه برای معماران؛ محاسبات، پروژه‌ها و اسناد در یک‌جا.',
  },
  overview: {
    en: 'Wanger Architect is an architecture workspace in English and Persian. It is designed to work as an independent browser application, a Telegram Mini App and a Telegram bot, all sharing one backend and one account.',
    fa: 'Wanger Architect یک محیط کار معماری به زبان فارسی و انگلیسی است. این محصول به‌صورت برنامه‌ی مستقل مرورگر، مینی‌اپ تلگرام و ربات تلگرام طراحی شده و همه‌ی این کانال‌ها از یک سرور و یک حساب مشترک استفاده می‌کنند.',
  },
  purpose: {
    en: 'Architects and students move between calculators, task lists and folders of drawings. Architect brings that work together and shows the formula, steps and assumptions behind each result.',
    fa: 'معماران و دانشجویان معماری مدام میان ماشین‌حساب، فهرست کارها و پوشه‌ی نقشه‌ها جابه‌جا می‌شوند. Architect این کارها را کنار هم می‌آورد و فرمول، مراحل و فرض‌های هر نتیجه را نشان می‌دهد.',
  },
  features: [
    {
      status: 'built',
      title: { en: 'Architectural calculators', fa: 'محاسبات معماری' },
      description: {
        en: 'Deterministic calculations with unit handling. Results list their formulas, steps, warnings and assumptions.',
        fa: 'محاسبات قطعی با پشتیبانی از واحدها. هر نتیجه فرمول، مراحل، هشدارها و فرض‌های خود را نشان می‌دهد.',
      },
    },
    {
      status: 'built',
      title: { en: 'Project management', fa: 'مدیریت پروژه' },
      description: {
        en: 'Projects and subprojects with scheduled tasks, notes, progress reports and an activity timeline.',
        fa: 'پروژه و زیرپروژه با کارهای زمان‌بندی‌شده، یادداشت، گزارش پیشرفت و خط زمانی فعالیت‌ها.',
      },
    },
    {
      status: 'in-development',
      title: { en: 'Document center', fa: 'مرکز اسناد' },
      description: {
        en: 'Previews, text extraction, OCR, search and version history are written. Durable file storage is not set up yet.',
        fa: 'پیش‌نمایش، استخراج متن، OCR، جست‌وجو و تاریخچه‌ی نسخه‌ها نوشته شده است، اما فضای ذخیره‌سازی پایدار هنوز راه‌اندازی نشده.',
      },
    },
    {
      status: 'in-development',
      title: { en: 'One account for browser and Telegram', fa: 'یک حساب برای مرورگر و تلگرام' },
      description: {
        en: 'Google sign-in with Telegram as a linked channel. So far it has been tested only against simulated providers.',
        fa: 'ورود با Google و تلگرام به‌عنوان کانال متصل به همان حساب. تا امروز فقط با سرویس‌های شبیه‌سازی‌شده آزموده شده است.',
      },
    },
    {
      status: 'in-development',
      title: { en: 'Optional AI assistance', fa: 'دستیار هوش مصنوعی اختیاری' },
      description: {
        en: 'Switched off, and not yet tried with a real AI provider. It is designed to ask for consent before each request leaves the platform.',
        fa: 'خاموش است و هنوز با ارائه‌دهنده‌ی واقعی هوش مصنوعی آزموده نشده. طوری طراحی شده که پیش از ارسال هر درخواست به بیرون، رضایت بگیرد.',
      },
    },
  ],
  architecture: {
    en: [
      'Modular Python backend (FastAPI) with PostgreSQL and Redis.',
      'One React and TypeScript frontend for the browser and the Telegram Mini App.',
      'Google sign-in, with Telegram as a linked channel instead of a separate account.',
      'Ownership and authorization enforced in the backend for every private resource.',
    ],
    fa: [
      'سرور ماژولار پایتون (FastAPI) با PostgreSQL و Redis.',
      'یک رابط کاربری مشترک React و TypeScript برای مرورگر و مینی‌اپ تلگرام.',
      'ورود با Google؛ تلگرام یک کانال متصل به همان حساب است، نه حسابی جداگانه.',
      'بررسی مالکیت و مجوز دسترسی در سرور برای هر منبع خصوصی.',
    ],
  },
  stack: {
    interface: { en: 'Browser and Telegram', fa: 'مرورگر و تلگرام' },
    signIn: { en: 'Google', fa: 'Google' },
    server: { en: 'Python API', fa: 'API پایتون' },
    database: { en: 'PostgreSQL', fa: 'PostgreSQL' },
  },
  limitations: {
    en: [
      'Do not upload real or confidential project files to the preview.',
      'Results are preliminary estimates. They do not replace structural design, regulatory approval or a qualified professional.',
      'Drawing review reads text only. DWG, DXF, IFC, Revit and 3D files are not supported.',
    ],
    fa: [
      'پرونده‌های واقعی یا محرمانه‌ی پروژه را در نسخه‌ی پیش‌نمایش بارگذاری نکنید.',
      'نتایج، برآورد اولیه هستند و جای طراحی سازه، تأییدیه‌ی قانونی یا نظر متخصص را نمی‌گیرند.',
      'بررسی نقشه فقط بر پایه‌ی متن است. پرونده‌های DWG، DXF، IFC، Revit و سه‌بعدی پشتیبانی نمی‌شوند.',
    ],
  },
  languages: ['en', 'fa'],
  accessLabel: { en: 'View the public preview', fa: 'مشاهده‌ی پیش‌نمایش عمومی' },
  repositoryUrl: 'https://github.com/arazshirafkan/wanger-architect',
  documentation: {
    url: 'https://github.com/arazshirafkan/wanger-architect/blob/main/docs/USER_GUIDE.md',
    label: { en: 'User guide', fa: 'راهنمای کاربر (انگلیسی)' },
  },
  support: {
    url: 'https://github.com/arazshirafkan/wanger-architect/issues/new/choose',
    label: { en: 'Report a problem or suggest a feature', fa: 'گزارش مشکل یا پیشنهاد قابلیت' },
  },
  privacyPolicyUrl: {
    en: 'https://wanger-architect-public-preview.onrender.com/privacy.html',
    fa: 'https://wanger-architect-public-preview.onrender.com/privacy.fa.html',
  },
  image: {
    name: { en: 'architect-en', fa: 'architect-fa' },
    alt: {
      en: 'Public preview page of Wanger Architect with the headline “Design with clarity” and a notice that sign-in is not open yet.',
      fa: 'صفحه‌ی پیش‌نمایش عمومی Wanger Architect با یک عنوان بزرگ و اطلاعیه‌ی باز نبودن ورود.',
    },
    caption: {
      en: 'The public preview page, captured on 25 December 2026.',
      fa: 'صفحه‌ی پیش‌نمایش عمومی، ثبت‌شده در ۴ دی ۱۴۰۵.',
    },
    width: 1280,
    height: 800,
  },
  lastVerified: '2026-12-25',
};
