import type { Product } from './types';

export const academy: Product = {
  id: 'academy',
  slug: 'academy',
  name: 'Wanger Academy',
  category: 'education-media',
  status: 'in-development',
  statusNote: {
    en: 'The production engine is open source and runs on your own computer. There is no hosted service.',
    fa: 'موتور تولید، متن‌باز است و روی رایانه‌ی خودتان اجرا می‌شود. هنوز سرویس آنلاینی وجود ندارد.',
  },
  summary: {
    en: 'An open-source engine for researching, writing and producing bilingual engineering documentaries.',
    fa: 'موتور متن‌باز برای پژوهش، نگارش و تولید مستندهای مهندسی دوزبانه.',
  },
  overview: {
    en: 'Wanger Academy is built on the Academy Engine, a modular Python application that organizes a documentary from first source to finished video. It serves Persian and English films about architecture and civil engineering.',
    fa: 'Wanger Academy بر پایه‌ی Academy Engine ساخته شده است؛ یک برنامه‌ی ماژولار پایتون که مسیر ساخت مستند را از نخستین منبع تا ویدئوی نهایی سامان می‌دهد. تمرکز آن بر مستندهای فارسی و انگلیسی درباره‌ی معماری و مهندسی عمران است.',
  },
  purpose: {
    en: 'Educational films are only as good as their sources. The engine keeps every claim linked to its evidence, so an editor can trace a sentence in the script back to a page in a paper.',
    fa: 'ارزش یک فیلم آموزشی به منابع آن است. این موتور هر ادعا را به شواهدش پیوند می‌دهد تا ویراستار بتواند از یک جمله‌ی متن به صفحه‌ی مشخصی از یک مقاله برسد.',
  },
  features: [
    {
      title: { en: 'Traceable research', fa: 'پژوهش قابل ردیابی' },
      description: {
        en: 'Bilingual scholarly search, a reusable source catalogue, and claims linked to page-level evidence.',
        fa: 'جست‌وجوی علمی دوزبانه، فهرست منابع قابل استفاده‌ی مجدد و ادعاهایی که به شواهدِ در سطح صفحه پیوند خورده‌اند.',
      },
    },
    {
      title: { en: 'Scripts and editorial review', fa: 'متن و بازبینی تحریریه' },
      description: {
        en: 'Outline-based scripts, immutable revisions, and checks for evidence gaps, contradictions and repetition.',
        fa: 'متن بر پایه‌ی طرح کلی، نسخه‌های تغییرناپذیر و بررسی کمبود شواهد، تناقض و تکرار.',
      },
    },
    {
      title: { en: 'Narration and subtitles', fa: 'روایت و زیرنویس' },
      description: {
        en: 'Pronunciation review, optional Persian and English speech, and SRT and WebVTT subtitle export.',
        fa: 'بازبینی تلفظ، تولید اختیاری گفتار فارسی و انگلیسی و خروجی زیرنویس SRT و WebVTT.',
      },
    },
    {
      title: { en: 'Local video rendering', fa: 'رندر محلی ویدئو' },
      description: {
        en: 'Storyboards, rights tracking for every asset, motion graphics and MP4 rendering on your own machine.',
        fa: 'استوری‌بورد، پیگیری حقوق هر دارایی تصویری، موشن‌گرافیک و رندر MP4 روی رایانه‌ی خودتان.',
      },
    },
  ],
  architecture: {
    en: [
      'Local Python application with a command line, a web studio and a SQLite database.',
      'Speech, image generation and publishing are optional adapters, not requirements.',
      'Uploads to YouTube need an explicit approval from the operator.',
    ],
    fa: [
      'برنامه‌ی محلی پایتون با خط فرمان، استودیوی وب و پایگاه داده‌ی SQLite.',
      'تولید گفتار، ساخت تصویر و انتشار، افزونه‌های اختیاری هستند، نه پیش‌نیاز.',
      'بارگذاری در YouTube به تأیید صریح کاربر نیاز دارد.',
    ],
  },
  stack: {
    interface: { en: 'Command line and web studio', fa: 'خط فرمان و استودیوی وب' },
    signIn: { en: 'None, runs locally', fa: 'ندارد؛ محلی اجرا می‌شود' },
    server: { en: 'Your own computer', fa: 'رایانه‌ی خودتان' },
    database: { en: 'SQLite file', fa: 'پرونده‌ی SQLite' },
  },
  limitations: {
    en: [
      'Installation requires Python 3.11 or newer and some familiarity with the command line.',
      'Automatic checks support an editor. They do not verify that a claim is true.',
    ],
    fa: [
      'نصب آن به پایتون ۳٫۱۱ یا جدیدتر و کمی آشنایی با خط فرمان نیاز دارد.',
      'بررسی‌های خودکار به ویراستار کمک می‌کنند، اما درستیِ یک ادعا را تأیید نمی‌کنند.',
    ],
  },
  languages: ['en', 'fa'],
  accessLabel: null,
  repositoryUrl: 'https://github.com/arazshirafkan/wanger-academy-engine',
  documentation: {
    url: 'https://github.com/arazshirafkan/wanger-academy-engine#readme',
    label: { en: 'Installation and usage', fa: 'نصب و استفاده (انگلیسی)' },
  },
  support: null,
  privacyPolicyUrl: null,
  image: null,
  lastVerified: '2026-12-25',
};
