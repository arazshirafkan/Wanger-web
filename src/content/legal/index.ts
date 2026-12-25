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
          'The website has no accounts, analytics, advertising or tracking. It does not ask for personal information and has no database.',
          'If a contact form is shown, it opens your own email app. The website does not receive or keep what you type.',
        ],
        fa: [
          'این وب‌سایت حساب کاربری، ابزار آمارگیری، تبلیغات یا ردیابی ندارد. اطلاعات شخصی نمی‌خواهد و پایگاه داده‌ای هم ندارد.',
          'اگر فرم تماس نمایش داده شود، برنامه‌ی ایمیل خودتان را باز می‌کند. وب‌سایت نوشته‌ی شما را دریافت یا نگهداری نمی‌کند.',
        ],
      },
    },
    {
      id: 'hosting',
      heading: { en: 'Hosting', fa: 'میزبانی' },
      paragraphs: {
        en: [
          'Like every website, this one is delivered by a hosting provider. The provider receives technical data such as your IP address and browser type in order to send the page and protect the service.',
          'The provider will be named here once hosting is final.',
        ],
        fa: [
          'این وب‌سایت مانند هر سایت دیگری از طریق یک شرکت میزبانی ارائه می‌شود. میزبان برای ارسال صفحه و محافظت از سرویس، داده‌های فنی مانند نشانی IP و نوع مرورگر شما را دریافت می‌کند.',
          'پس از نهایی شدن میزبانی، نام این شرکت همین‌جا نوشته می‌شود.',
        ],
      },
    },
    {
      id: 'browser',
      heading: { en: 'What is stored in your browser', fa: 'چه چیزی در مرورگر شما ذخیره می‌شود' },
      paragraphs: {
        en: [
          'If you choose a language, that choice is saved in your browser’s local storage. It never leaves your device. The Cookie Policy explains how to remove it.',
        ],
        fa: [
          'اگر زبانی را انتخاب کنید، همان انتخاب در حافظه‌ی محلی مرورگر شما ذخیره می‌شود و از دستگاهتان خارج نمی‌شود. روش پاک کردن آن در سیاست کوکی آمده است.',
        ],
      },
    },
    {
      id: 'products',
      heading: { en: 'Wanger products', fa: 'محصولات Wanger' },
      paragraphs: {
        en: [
          'Products are separate services and handle data differently. Read the privacy policy of a product before you use it. Links to these policies are on the product pages.',
        ],
        fa: [
          'محصولات، سرویس‌های جداگانه‌ای هستند و با داده به شکل‌های متفاوتی برخورد می‌کنند. پیش از استفاده از هر محصول، سیاست حریم خصوصی همان محصول را بخوانید. پیوند آن‌ها در صفحه‌ی محصولات قرار دارد.',
        ],
      },
    },
    {
      id: 'rights',
      heading: { en: 'Your rights', fa: 'حقوق شما' },
      paragraphs: {
        en: [
          'Depending on where you live, the law may give you the right to see, correct or delete data about you. This website keeps no such data. For a product, use the contact route in that product’s own policy.',
        ],
        fa: [
          'بسته به محل زندگی شما، ممکن است قانون حق دیدن، اصلاح یا حذف داده‌هایتان را به شما بدهد. این وب‌سایت چنین داده‌ای نگه نمی‌دارد. برای هر محصول، از راه تماس نوشته‌شده در سیاست همان محصول استفاده کنید.',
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
          'We check product information against each project and show the date of the last check. Products change, so details may be out of date. Plans are not promises.',
          'Nothing here is medical, structural, legal or other professional advice.',
        ],
        fa: [
          'اطلاعات محصولات را با هر پروژه تطبیق می‌دهیم و تاریخ آخرین بررسی را نشان می‌دهیم. محصولات تغییر می‌کنند، پس ممکن است جزئیاتی قدیمی شده باشد. برنامه‌های آینده تعهد به شمار نمی‌آیند.',
          'هیچ بخشی از این سایت توصیه‌ی پزشکی، سازه‌ای، حقوقی یا تخصصی دیگر نیست.',
        ],
      },
    },
    {
      id: 'use',
      heading: { en: 'Acceptable use', fa: 'استفاده‌ی مجاز' },
      paragraphs: {
        en: [
          'Do not disrupt the website, try to gain access you were not given, or present its content as your own product. Security research that follows the process on the Trust & Security page is welcome.',
        ],
        fa: [
          'در کار وب‌سایت اختلال ایجاد نکنید، برای دسترسی غیرمجاز تلاش نکنید و محتوای آن را به نام محصول خودتان ارائه ندهید. از پژوهش امنیتی مطابق روش صفحه‌ی اعتماد و امنیت استقبال می‌کنیم.',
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
          'This website does not set any cookies. That is why you do not see a consent banner. If the hosting provider ever adds a cookie needed for security, it will be listed here.',
        ],
        fa: [
          'این وب‌سایت هیچ کوکی‌ای ایجاد نمی‌کند و به همین دلیل پنجره‌ی رضایت نمی‌بینید. اگر روزی شرکت میزبانی کوکی لازمی برای امنیت اضافه کند، در همین صفحه نوشته می‌شود.',
        ],
      },
    },
    {
      id: 'local-storage',
      heading: { en: 'Your language choice', fa: 'زبان انتخابی شما' },
      paragraphs: {
        en: [
          'When you use the language switcher, your browser stores one item named “wanger.language” with the value “en” or “fa”. It is used to open the home page in your language and is not sent to us.',
        ],
        fa: [
          'وقتی زبان را عوض می‌کنید، مرورگر شما یک مورد با نام «wanger.language» و مقدار «en» یا «fa» ذخیره می‌کند. از آن فقط برای باز کردن صفحه‌ی اصلی به زبان شما استفاده می‌شود و برای ما ارسال نمی‌شود.',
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
