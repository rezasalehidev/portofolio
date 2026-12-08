import type { ExperienceItem, LandingPageData } from "../types/portfolio";

export const HEADER_FA = {
  title: "رضا صالحی",
  paragraph:
    "توسعه‌دهنده Full-Stack برای ساخت محصولات وب و موبایل از ابتدا تا انتها — قدرت در فرانت‌اند، بک‌اند پایدار، و قابلیت‌های مبتنی بر هوش مصنوعی در مواقع لازم.",
};

export const ABOUT_FA = {
  paragraph:
    "توسعه‌دهنده فول‌استک وب و موبایل با {{years}} سال تجربه در شرکت‌های محصول‌محور و تیم‌های ریموت. رابط‌های تمیز با React، Vue و Angular می‌سازم، بک‌اند را با Node.js، NestJS، Django و Flask پیش می‌برم و در صورت نیاز قابلیت‌های AI مثل RAG و LLM را اضافه می‌کنم. ارتباط شفاف، همکاری قابل‌اعتماد و یادگیری مداوم.",
  careerStartYear: 2017,
};

export const CONTACT_FA = {
  address: "ایران، کرج",
};

export const EXPERIENCE_FA: ExperienceItem[] = [
  {
    role: "توسعه‌دهنده ارشد فول‌استک",
    company: "Boxy",
    companyUrl: "https://www.tryboxy.com/en/",
    period: "03/2024 – اکنون",
    location: "دبی، امارات (ریموت)",
    links: [
      {
        label: "اپ اندروید",
        url: "https://play.google.com/store/apps/details?id=com.tryboxy.merchant&hl=en",
      },
      {
        label: "اپ iOS",
        url: "https://apps.apple.com/us/app/boxy-%D8%A8%D9%88%D9%83%D8%B3%D9%8A/id6739261592",
      },
    ],
    highlights: [
      "رهبری تحویل فول‌استک پلتفرم لجستیک بازرگانان Boxy در وب، اندروید و iOS — از طراحی API تا انتشار کلاینت‌های React/Vue/Nuxt.js و React Native.",
      "یکپارچه‌سازی گردش‌کار بازرگانان در وب و موبایل و کاهش زمان انتشار از ۳ هفته به ۹ روز.",
      "نگهداری ماژول‌های مشترک محصول در React، Vue و Nuxt.js برای هم‌ترازی وب و موبایل در ارسال، پیگیری و عملیات سفارش.",
      "بازنویسی مسیرهای پرترافیک سفارش و پرداخت با کاهش ۳۸٪ تأخیر API و موفقیت تراکنش ۹۹.۹۵٪ در اوج ترافیک.",
      "طراحی سیستم کامپوننت چندبرندی و مدیریت state یکپارچه با Zustand و RTK Query.",
      "تقویت سرویس‌های NestJS و Django با PostgreSQL و Redis برای جریان‌های پرتراکم ارسال و پرداخت.",
    ],
    technologies: [
      "React",
      "Vue",
      "Nuxt.js",
      "React Native",
      "TypeScript",
      "NestJS",
      "Node.js",
      "Django",
      "PostgreSQL",
      "Redis",
      "Zustand",
      "RTK Query",
    ],
  },
  {
    role: "توسعه‌دهنده فول‌استک",
    company: "Agileful",
    companyUrl: "https://agileful.com",
    period: "01/2019 – 02/2021",
    location: "برلین، آلمان (ریموت)",
    highlights: [
      "مالکیت تحویل فول‌استک در ۵ حوزه محصولی شامل استریم، ابزارهای همکاری، داشبورد و APIها در چارچوب Agile/Scrum.",
      "ساخت کلاینت‌های React، Vue و Angular با TypeScript و ماژول‌های UI قابل‌استفاده مجدد.",
      "پیاده‌سازی میکروسرویس‌های ناهمزمان با Node.js، NestJS و Redis برای بیش از ۱۰۰ هزار اتصال WebSocket همزمان.",
      "یکپارچه‌سازی WebRTC در داشبوردهای سازمانی و کاهش ۲۲٪ تأخیر صوت/از دست رفتن پکت.",
      "تقویت سرویس‌های Django و NestJS همراه با Docker و مرزهای سرویس قابل‌مانیتورینگ.",
      "همکاری نزدیک با محصول و QA برای اولویت‌بندی نقشه راه و کاهش حوادث پروداکشن.",
    ],
    technologies: [
      "React",
      "Vue",
      "Angular",
      "TypeScript",
      "RxJS",
      "Node.js",
      "NestJS",
      "Django",
      "WebSockets",
      "WebRTC",
      "Redis",
      "Docker",
      "Agile / Scrum",
    ],
  },
  {
    role: "توسعه‌دهنده ارشد فرانت‌اند",
    company: "Espad",
    companyUrl: "https://espad.ir",
    period: "04/2022 – 03/2023",
    location: "تهران، ایران (ریموت)",
    highlights: [
      "بازنویسی معماری Angular سازمانی با lazy-loading و مرزهای ماژولار؛ کاهش ۲۸٪ حجم باندل اولیه و ۱۵٪ نرخ پرش.",
      "تحویل گردش‌کارهای پیچیده دامنه با Angular Reactive Forms و ماژول‌های React در اسپرینت‌های Agile.",
      "پیاده‌سازی state و جریان‌های async با RxJS و NgRx و افزایش ۱۸٪ تبدیل checkout.",
      "اتوماسیون CI/CD با GitHub Actions و Docker و افزایش ۵۰٪ سرعت انتشار تیم.",
    ],
    technologies: [
      "Angular",
      "React",
      "TypeScript",
      "RxJS",
      "NgRx",
      "Angular Signals",
      "Reactive Forms",
      "Angular Router",
      "Dependency Injection",
      "Angular Material",
      "SCSS",
      "Agile / Scrum",
      "GitHub Actions",
      "Docker",
    ],
  },
  {
    role: "لید مهندسی فرانت‌اند",
    company: "Apsy",
    companyUrl: "https://apsy.io",
    period: "03/2023 – 03/2024",
    location: "سان‌فرانسیسکو، آمریکا (ریموت)",
    highlights: [
      "هدایت تیم ۱۲ نفره مهندسی برای استانداردهای معماری، کیفیت PR و تحویل اسپرینت در پلتفرم‌های AI.",
      "ساخت رابط‌های استریم زنده برای سفارشی‌سازی اپ‌های generative AI با React، Vue، WebSockets و Tailwind؛ افزایش ۶۰٪ نگهداری کاربران فعال هفتگی.",
      "طراحی پایپ‌لاین رگرسیون و تله‌متری با Jest و Sentry و کاهش ۴۲٪ باگ‌های خروجی به پروداکشن.",
    ],
    technologies: [
      "React",
      "Vue",
      "Next.js",
      "TypeScript",
      "WebSockets",
      "Tailwind CSS",
      "Jest",
      "Sentry",
    ],
  },
  {
    role: "مهندس فرانت‌اند",
    company: "Apsaaz",
    companyUrl: "https://apsaaz.com",
    period: "02/2021 – 04/2022",
    location: "تهران، ایران (ریموت)",
    highlights: [
      "طراحی معماری فرانت‌اند مقیاس‌پذیر با React و Vue برای بیش از ۱۰ اپلیکیشن کلاینت.",
      "انتشار کتابخانه داخلی بیش از ۵۰ کامپوننت قابل‌استفاده مجدد برای React، Vue و React Native و کاهش ۳۰٪ زمان ساخت فیچر.",
      "پیاده‌سازی احراز هویت و همگام‌سازی state با Redux Toolkit برای پاسخ‌گویی زیر ۱۰۰ میلی‌ثانیه در شبکه‌های ضعیف.",
    ],
    technologies: [
      "React",
      "Vue",
      "React Native",
      "Redux Toolkit",
      "RESTful APIs",
      "Material UI",
    ],
  },
  {
    role: "توسعه‌دهنده فول‌استک",
    company: "Tara",
    companyUrl: "https://tara.mobi",
    period: "02/2018 – 01/2019",
    location: "تهران، ایران (هیبرید)",
    highlights: [
      "رهبری توسعه فول‌استک پرتال‌های وب و PWA با React، Next.js و سرویس‌های Node.js و افزایش ۲۸٪ تکمیل تسک‌های فعال.",
      "پیاده‌سازی SSR در Next.js و کش Service Worker با کاهش ۴۵٪ FCP و افزایش ۲۰٪ retention سی‌روزه.",
      "طراحی پایپ‌لاین‌های aggregation و ایندکس MongoDB با کاهش ۳۸٪ تأخیر کوئری برای بیش از ۱۵ هزار کاربر موبایل.",
    ],
    technologies: [
      "React",
      "Next.js",
      "Node.js",
      "Vue.js",
      "Nuxt.js",
      "PWA",
      "MongoDB",
      "REST APIs",
    ],
  },
  {
    role: "توسعه‌دهنده جونیور / فریلنس وب",
    company: "Ponisha",
    period: "06/2017 – 01/2018",
    location: "ایران (ریموت)",
    highlights: [
      "ساخت بیش از ۱۲ اپلیکیشن وب سفارشی و فروشگاه آنلاین واکنش‌گرا با JavaScript، HTML5/SCSS، Node.js و MySQL با رضایت کامل مشتریان.",
      "طراحی قالب‌های UI قابل‌استفاده مجدد و گردش‌کار استاندارد کراس‌براوزر با کاهش ۳۵٪ تیکت‌های نگهداری و بهبود ۲۵٪ سرعت بارگذاری.",
      "پیاده‌سازی اسکیماهای SEO و DOM معنایی در لندینگ‌ها و افزایش میانگین ۴۰٪ ترافیک ارگانیک در ۹۰ روز اول.",
    ],
    technologies: ["JavaScript", "HTML5", "CSS3", "Node.js", "MySQL"],
  },
];

export const getLocalizedLandingContent = (
  locale: "en" | "fa",
  base: LandingPageData
): LandingPageData => {
  if (locale !== "fa") {
    return base;
  }

  return {
    ...base,
    Header: {
      title: HEADER_FA.title,
      paragraph: HEADER_FA.paragraph,
    },
    About: {
      paragraph: ABOUT_FA.paragraph,
      careerStartYear: ABOUT_FA.careerStartYear,
    },
    Experience: EXPERIENCE_FA,
    Contact: base.Contact
      ? {
          ...base.Contact,
          address: CONTACT_FA.address,
        }
      : base.Contact,
  };
};
