import type { LegalDocument } from './types';

export type { LegalDocument } from './types';

/*
 * DRAFTS. Every page shows a notice saying so. The details that need the owner or a lawyer are
 * listed in docs/content/content-management.md, under "Legal pages".
 */

const operatorSection = {
  id: 'operator',
  heading: { en: 'Who runs this website', fa: 'گرداننده‌ی وب‌سایت' },
  paragraphs: {
    en: [
      'Wanger is a brand name. The legal name, address and contact details of the operator will be added here before the official launch.',
    ],
    fa: [
      'Wanger یک نام تجاری است. نام حقوقی، نشانی و راه تماس گرداننده پیش از راه‌اندازی رسمی در همین بخش افزوده می‌شود.',
    ],
  },
} as const;

const changesSection = {
  id: 'changes',
  heading: { en: 'Changes', fa: 'تغییرات' },
  paragraphs: {
    en: ['When this text changes, the date at the top of the page changes too.'],
    fa: ['هر بار که این متن تغییر کند، تاریخ بالای صفحه نیز به‌روز می‌شود.'],
  },
} as const;

export const privacyPolicy: LegalDocument = {
  id: 'privacy',
  title: { en: 'Privacy Policy', fa: 'سیاست حریم خصوصی' },
  description: {
    en: 'What the Wanger website does and does not record when you visit it.',
    fa: 'وب‌سایت Wanger هنگام بازدید شما چه چیزی را ثبت می‌کند و چه چیزی را نه.',
  },
  updated: '2026-12-25',
  sections: [
    operatorSection,
    {
      id: 'collection',
      heading: { en: 'What this website collects', fa: 'این وب‌سایت چه چیزی جمع می‌کند' },
      paragraphs: {
        en: [
          'The website has no accounts, analytics, advertising or tracking code, and no database or server program of its own that could receive what you type.',
          'The product search works inside your browser. Your search words are not sent anywhere.',
        ],
        fa: [
          'این وب‌سایت حساب کاربری، ابزار آمارگیری، تبلیغات یا کد ردیابی ندارد. پایگاه داده یا برنامه‌ی سروری هم ندارد که نوشته‌ی شما را دریافت کند.',
          'جست‌وجوی محصولات داخل مرورگر شما انجام می‌شود و واژه‌های جست‌وجو به جایی فرستاده نمی‌شوند.',
        ],
      },
    },
    {
      id: 'contact',
      heading: { en: 'If you contact us', fa: 'اگر با ما تماس بگیرید' },
      paragraphs: {
        en: [
          'The Contact page shows a form only when a monitored mailbox exists. The form asks for your name, a topic and a message, and uses them to prepare an email in your own email app. This website does not send, receive or store them.',
          'If you then send the email, your email provider and ours process it, including your address, name and message. How long we keep such emails will be stated here before the mailbox opens.',
          'Reports on GitHub are public. GitHub handles them under its own privacy policy, so do not include personal information.',
        ],
        fa: [
          'صفحه‌ی تماس فقط زمانی فرم نشان می‌دهد که صندوق ایمیلی با پاسخ‌گویی منظم وجود داشته باشد. فرم نام، موضوع و پیام شما را می‌خواهد تا ایمیلی در برنامه‌ی ایمیل خودتان آماده کند. این وب‌سایت آن‌ها را ارسال، دریافت یا ذخیره نمی‌کند.',
          'اگر آن ایمیل را بفرستید، سرویس ایمیل شما و ما آن را پردازش می‌کنند؛ از جمله نشانی، نام و پیام شما. مدت نگهداری این ایمیل‌ها پیش از باز شدن صندوق همین‌جا نوشته می‌شود.',
          'گزارش‌های GitHub عمومی هستند و GitHub آن‌ها را طبق سیاست حریم خصوصی خودش مدیریت می‌کند؛ پس اطلاعات شخصی در آن‌ها ننویسید.',
        ],
      },
    },
    {
      id: 'hosting',
      heading: { en: 'Hosting', fa: 'میزبانی' },
      paragraphs: {
        en: [
          'Every website needs a hosting provider to deliver its pages. The provider can process technical request data, such as your IP address, browser type, the page you asked for and the time, and may keep it in logs.',
          'No hosting provider has been chosen for the official website. Its name, the data it processes and how long it keeps logs will be stated here before launch.',
        ],
        fa: [
          'هر وب‌سایتی برای نمایش صفحه‌هایش به یک شرکت میزبانی نیاز دارد. میزبان می‌تواند داده‌های فنی درخواست مانند نشانی IP، نوع مرورگر، صفحه‌ی درخواستی و زمان آن را پردازش و شاید در گزارش‌های خود نگهداری کند.',
          'هنوز شرکت میزبانی برای وب‌سایت رسمی انتخاب نشده است. نام آن، داده‌هایی که پردازش می‌کند و مدت نگهداری گزارش‌ها پیش از راه‌اندازی همین‌جا نوشته می‌شود.',
        ],
      },
    },
    {
      id: 'browser',
      heading: { en: 'What is stored in your browser', fa: 'چه چیزی در مرورگر شما ذخیره می‌شود' },
      paragraphs: {
        en: [
          'If you use the language switcher, your choice is saved in your browser’s local storage. This is not a cookie: the browser does not send it with requests, and this website does not transmit it. The Cookie Policy explains how to remove it.',
        ],
        fa: [
          'اگر زبان را عوض کنید، انتخاب شما در حافظه‌ی محلی مرورگر ذخیره می‌شود. این با کوکی فرق دارد: مرورگر آن را همراه درخواست‌ها نمی‌فرستد و این وب‌سایت هم آن را ارسال نمی‌کند. روش پاک کردن آن در سیاست کوکی آمده است.',
        ],
      },
    },
    {
      id: 'products',
      heading: { en: 'Wanger products', fa: 'محصولات Wanger' },
      paragraphs: {
        en: [
          'Products are separate services and handle data differently. Read the privacy policy of a product before you use it. Where a product has published one, its page links to it.',
        ],
        fa: [
          'محصولات، سرویس‌های جداگانه‌ای هستند و با داده به شکل‌های متفاوتی برخورد می‌کنند. پیش از استفاده از هر محصول، سیاست حریم خصوصی همان محصول را بخوانید. اگر محصولی چنین سندی منتشر کرده باشد، پیوندش در صفحه‌ی همان محصول هست.',
        ],
      },
    },
    {
      id: 'rights',
      heading: { en: 'Your rights', fa: 'حقوق شما' },
      paragraphs: {
        en: [
          'Depending on where you live, the law may give you the right to see, correct or delete data about you. The website itself has no records about you, but a hosting provider or an email mailbox may. The way to make a request will be added here together with the operator’s details. For a product, use the contact route in that product’s own policy.',
        ],
        fa: [
          'بسته به محل زندگی شما، ممکن است قانون حق دیدن، اصلاح یا حذف داده‌هایتان را به شما بدهد. خود وب‌سایت پرونده‌ای درباره‌ی شما ندارد، اما شرکت میزبانی یا صندوق ایمیل ممکن است داشته باشد. راه ثبت درخواست همراه با مشخصات گرداننده همین‌جا افزوده می‌شود. برای هر محصول، از راه تماس نوشته‌شده در سیاست همان محصول استفاده کنید.',
        ],
      },
    },
    changesSection,
  ],
};

export const termsOfService: LegalDocument = {
  id: 'terms',
  title: { en: 'Terms of Service', fa: 'شرایط استفاده' },
  description: {
    en: 'The conditions for using the Wanger website.',
    fa: 'شرایط استفاده از وب‌سایت Wanger.',
  },
  updated: '2026-12-25',
  sections: [
    operatorSection,
    {
      id: 'purpose',
      heading: { en: 'What this website is for', fa: 'این وب‌سایت برای چیست' },
      paragraphs: {
        en: [
          'This website describes the Wanger ecosystem and links to its products. Using a product is subject to that product’s own terms, where they exist.',
        ],
        fa: [
          'این وب‌سایت اکوسیستم Wanger را معرفی می‌کند و به محصولات آن پیوند می‌دهد. استفاده از هر محصول، در صورت وجود، تابع شرایط همان محصول است.',
        ],
      },
    },
    {
      id: 'accuracy',
      heading: { en: 'Accuracy', fa: 'دقت اطلاعات' },
      paragraphs: {
        en: [
          'We check product information against each project and show the date of the last check. Products change, so details may be out of date or wrong. Plans are not promises.',
          'Nothing here is medical, structural, legal or other professional advice.',
        ],
        fa: [
          'اطلاعات محصولات را با هر پروژه تطبیق می‌دهیم و تاریخ آخرین بررسی را نشان می‌دهیم. محصولات تغییر می‌کنند، پس ممکن است جزئیاتی قدیمی یا نادرست باشد. برنامه‌های آینده تعهد به شمار نمی‌آیند.',
          'هیچ بخشی از این سایت توصیه‌ی پزشکی، سازه‌ای، حقوقی یا تخصصی دیگر نیست.',
        ],
      },
    },
    {
      id: 'use',
      heading: { en: 'Acceptable use', fa: 'استفاده‌ی مجاز' },
      paragraphs: {
        en: [
          'Do not disrupt the website, try to gain access you were not given, or present its content as your own product. If you find a security problem, follow the Trust & Security page. This is not permission to test Wanger products or services run by others.',
        ],
        fa: [
          'در کار وب‌سایت اختلال ایجاد نکنید، برای دسترسی غیرمجاز تلاش نکنید و محتوای آن را به نام محصول خودتان ارائه ندهید. اگر مشکلی امنیتی پیدا کردید، طبق صفحه‌ی اعتماد و امنیت عمل کنید. این بند اجازه‌ی آزمایش محصولات Wanger یا سرویس‌های دیگران نیست.',
        ],
      },
    },
    {
      id: 'property',
      heading: { en: 'Names and content', fa: 'نام‌ها و محتوا' },
      paragraphs: {
        en: [
          'The Wanger name, product names and the text of this website belong to their owner. Open-source projects are covered by the licence in their own repository.',
        ],
        fa: [
          'نام Wanger، نام محصولات و متن این وب‌سایت متعلق به صاحب آن است. پروژه‌های متن‌باز تابع مجوز موجود در مخزن خودشان هستند.',
        ],
      },
    },
    {
      id: 'links',
      heading: { en: 'Links to other sites', fa: 'پیوند به سایت‌های دیگر' },
      paragraphs: {
        en: ['Some links lead to services run by others, such as GitHub. Their own terms apply.'],
        fa: [
          'برخی پیوندها به سرویس‌های دیگران مانند GitHub می‌روند و تابع شرایط همان سرویس‌ها هستند.',
        ],
      },
    },
    {
      id: 'liability',
      heading: { en: 'Liability and governing law', fa: 'مسئولیت و قانون حاکم' },
      paragraphs: {
        en: [
          'The website is a preview and is provided as it is. Terms on liability and governing law depend on the operator’s legal details and will be added after legal review.',
        ],
        fa: [
          'این وب‌سایت در مرحله‌ی پیش‌نمایش است و به همین شکل ارائه می‌شود. بندهای مربوط به مسئولیت و قانون حاکم به مشخصات حقوقی گرداننده بستگی دارد و پس از بازبینی حقوقی افزوده می‌شود.',
        ],
      },
    },
    changesSection,
  ],
};

export const cookiePolicy: LegalDocument = {
  id: 'cookies',
  title: { en: 'Cookie Policy', fa: 'سیاست کوکی' },
  description: {
    en: 'The Wanger website sets no cookies. It stores one setting in your browser.',
    fa: 'وب‌سایت Wanger کوکی نمی‌گذارد و فقط یک تنظیم را در مرورگر شما ذخیره می‌کند.',
  },
  updated: '2026-12-25',
  sections: [
    {
      id: 'cookies',
      heading: { en: 'Cookies', fa: 'کوکی‌ها' },
      paragraphs: {
        en: [
          'This website does not set any cookies. That is why you do not see a consent banner. A hosting provider can add cookies of its own, for example for security. We will check this on the real hosting before launch and list any cookie here.',
        ],
        fa: [
          'این وب‌سایت هیچ کوکی‌ای ایجاد نمی‌کند و به همین دلیل پنجره‌ی رضایت نمی‌بینید. شرکت میزبانی ممکن است کوکی خودش را اضافه کند، مثلاً برای امنیت. پیش از راه‌اندازی این را روی میزبان واقعی بررسی می‌کنیم و هر کوکی را همین‌جا می‌نویسیم.',
        ],
      },
    },
    {
      id: 'local-storage',
      heading: { en: 'Your language choice', fa: 'زبان انتخابی شما' },
      paragraphs: {
        en: [
          'When you use the language switcher, your browser stores one item in local storage, named “wanger.language” with the value “en” or “fa”. It stays until you remove it, is used to open the home page in your language, and is not sent to us.',
        ],
        fa: [
          'وقتی زبان را عوض می‌کنید، مرورگر شما یک مورد با نام «wanger.language» و مقدار «en» یا «fa» ذخیره می‌کند. این مورد در حافظه‌ی محلی می‌ماند تا آن را پاک کنید. از آن فقط برای باز کردن صفحه‌ی اصلی به زبان شما استفاده می‌شود و برای ما ارسال نمی‌شود.',
        ],
      },
    },
    {
      id: 'removal',
      heading: { en: 'How to remove it', fa: 'روش پاک کردن' },
      paragraphs: {
        en: [
          'Clear the site data for this website in your browser settings. The site keeps working and starts in English again.',
        ],
        fa: [
          'داده‌های این سایت را از تنظیمات مرورگر پاک کنید. سایت همچنان کار می‌کند و دوباره با زبان انگلیسی شروع می‌شود.',
        ],
      },
    },
    changesSection,
  ],
};

export const legalDocuments = [privacyPolicy, termsOfService, cookiePolicy] as const;
