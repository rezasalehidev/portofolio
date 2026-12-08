export type UiKey =
  | "nav.about"
  | "nav.experience"
  | "nav.skills"
  | "nav.projects"
  | "nav.openSource"
  | "nav.contact"
  | "nav.cafeBazaar"
  | "header.ctaAbout"
  | "header.ctaProjects"
  | "about.title"
  | "experience.title"
  | "experience.subtitle"
  | "skills.title"
  | "skills.subtitle"
  | "skills.all"
  | "skills.frontend"
  | "skills.mobile"
  | "skills.backend"
  | "skills.ai"
  | "skills.devops"
  | "projects.title"
  | "projects.note"
  | "projects.vpn"
  | "projects.all"
  | "projects.web"
  | "projects.mobile"
  | "projects.bots"
  | "projects.openSource"
  | "projects.view"
  | "projects.bazaarTitle"
  | "projects.bazaarCopy"
  | "projects.bazaarCta"
  | "projects.stackAll"
  | "projects.stackAngular"
  | "projects.stackReact"
  | "projects.stackVue"
  | "projects.stackReactNative"
  | "projects.stackNode"
  | "projects.stackDjango"
  | "oss.title"
  | "oss.subtitle"
  | "oss.all"
  | "oss.frontend"
  | "oss.backend"
  | "oss.allStacks"
  | "oss.viewNpm"
  | "oss.viewPypi"
  | "oss.github"
  | "oss.docs"
  | "oss.copy"
  | "contact.messageTitle"
  | "contact.messageSubtitle"
  | "contact.name"
  | "contact.email"
  | "contact.message"
  | "contact.send"
  | "contact.sending"
  | "contact.getInTouch"
  | "contact.getInTouchCopy"
  | "contact.address"
  | "contact.emailLabel"
  | "theme.light"
  | "theme.dark"
  | "lang.en"
  | "lang.fa";

type Dictionary = Record<UiKey, string>;

export const UI_STRINGS: Record<"en" | "fa", Dictionary> = {
  en: {
    "nav.about": "About me",
    "nav.experience": "Experience",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.openSource": "Open Source",
    "nav.contact": "Contact",
    "nav.cafeBazaar": "Cafe Bazaar",
    "header.ctaAbout": "About me",
    "header.ctaProjects": "View projects",
    "about.title": "About me",
    "experience.title": "Professional Experience",
    "experience.subtitle":
      "Roles across product companies and remote teams, focused on full-stack delivery, frontend architecture, and scalable systems.",
    "skills.title": "Skills & Engineering Arsenal",
    "skills.subtitle":
      "A practical stack across frontend, mobile, backend, AI, and DevOps.",
    "skills.all": "All Skills",
    "skills.frontend": "Frontend",
    "skills.mobile": "Mobile",
    "skills.backend": "Backend",
    "skills.ai": "AI Engineering",
    "skills.devops": "DevOps",
    "projects.title": "Projects",
    "projects.note":
      "Selected product work across web apps, mobile clients, dashboards, and Telegram bots.",
    "projects.vpn": "Please turn on your VPN before opening some live demos.",
    "projects.all": "All",
    "projects.web": "Web",
    "projects.mobile": "Mobile",
    "projects.bots": "Telegram Bots",
    "projects.openSource": "Open Source",
    "projects.view": "View project",
    "projects.bazaarTitle": "Cafe Bazaar developer profile",
    "projects.bazaarCopy":
      "Browse my published Android apps on Cafe Bazaar — Iran Zamin programming group",
    "projects.bazaarCta": "View apps",
    "projects.stackAll": "All stacks",
    "projects.stackAngular": "Angular",
    "projects.stackReact": "React",
    "projects.stackVue": "Vue",
    "projects.stackReactNative": "React Native",
    "projects.stackNode": "Node.js",
    "projects.stackDjango": "Django",
    "oss.title": "Open Source",
    "oss.subtitle":
      "Packages I publish for Django, Node.js, Angular, React, React Native, and Three.js communities — free, MIT-licensed, and built for real product work.",
    "oss.all": "All",
    "oss.frontend": "Frontend",
    "oss.backend": "Backend",
    "oss.allStacks": "All stacks",
    "oss.viewNpm": "View on npm",
    "oss.viewPypi": "View on PyPI",
    "oss.github": "GitHub",
    "oss.docs": "Docs",
    "oss.copy": "Copy",
    "contact.messageTitle": "Leave me a message",
    "contact.messageSubtitle":
      "Tell me about your project, role, or collaboration idea.",
    "contact.name": "Name",
    "contact.email": "Email",
    "contact.message": "Message",
    "contact.send": "Send message",
    "contact.sending": "Sending...",
    "contact.getInTouch": "Get in touch",
    "contact.getInTouchCopy":
      "Feel free to reach out for collaborations or opportunities.",
    "contact.address": "Address",
    "contact.emailLabel": "Email",
    "theme.light": "Light",
    "theme.dark": "Dark",
    "lang.en": "EN",
    "lang.fa": "FA",
  },
  fa: {
    "nav.about": "درباره من",
    "nav.experience": "سوابق شغلی",
    "nav.skills": "مهارت‌ها",
    "nav.projects": "پروژه‌ها",
    "nav.openSource": "متن‌باز",
    "nav.contact": "تماس",
    "nav.cafeBazaar": "کافه بازار",
    "header.ctaAbout": "درباره من",
    "header.ctaProjects": "مشاهده پروژه‌ها",
    "about.title": "درباره من",
    "experience.title": "سوابق حرفه‌ای",
    "experience.subtitle":
      "نقش‌ها در شرکت‌های محصول‌محور و تیم‌های ریموت، با تمرکز روی فول‌استک، معماری فرانت‌اند و سیستم‌های مقیاس‌پذیر.",
    "skills.title": "مهارت‌ها و توانمندی‌های فنی",
    "skills.subtitle":
      "استک کاربردی در فرانت‌اند، موبایل، بک‌اند، هوش مصنوعی و DevOps.",
    "skills.all": "همه مهارت‌ها",
    "skills.frontend": "فرانت‌اند",
    "skills.mobile": "موبایل",
    "skills.backend": "بک‌اند",
    "skills.ai": "هوش مصنوعی",
    "skills.devops": "DevOps",
    "projects.title": "پروژه‌ها",
    "projects.note":
      "منتخبی از کارهای محصولی در وب، موبایل، داشبورد و ربات‌های تلگرام.",
    "projects.vpn": "برای باز کردن بعضی دموها لطفاً VPN را روشن کنید.",
    "projects.all": "همه",
    "projects.web": "وب",
    "projects.mobile": "موبایل",
    "projects.bots": "ربات تلگرام",
    "projects.openSource": "متن‌باز",
    "projects.view": "مشاهده پروژه",
    "projects.bazaarTitle": "پروفایل توسعه‌دهنده کافه بازار",
    "projects.bazaarCopy":
      "اپ‌های اندروید منتشرشده من در کافه بازار — گروه برنامه‌نویسی ایران‌زمین",
    "projects.bazaarCta": "مشاهده اپ‌ها",
    "projects.stackAll": "همه استک‌ها",
    "projects.stackAngular": "Angular",
    "projects.stackReact": "React",
    "projects.stackVue": "Vue",
    "projects.stackReactNative": "React Native",
    "projects.stackNode": "Node.js",
    "projects.stackDjango": "Django",
    "oss.title": "متن‌باز",
    "oss.subtitle":
      "پکیج‌هایی که برای جامعه Django، Node.js، Angular، React، React Native و Three.js منتشر می‌کنم — رایگان، با لایسنس MIT و مناسب کار واقعی.",
    "oss.all": "همه",
    "oss.frontend": "فرانت‌اند",
    "oss.backend": "بک‌اند",
    "oss.allStacks": "همه استک‌ها",
    "oss.viewNpm": "مشاهده در npm",
    "oss.viewPypi": "مشاهده در PyPI",
    "oss.github": "گیت‌هاب",
    "oss.docs": "مستندات",
    "oss.copy": "کپی",
    "contact.messageTitle": "پیام بگذارید",
    "contact.messageSubtitle":
      "درباره پروژه، موقعیت شغلی یا ایده همکاری بنویسید.",
    "contact.name": "نام",
    "contact.email": "ایمیل",
    "contact.message": "پیام",
    "contact.send": "ارسال پیام",
    "contact.sending": "در حال ارسال...",
    "contact.getInTouch": "در تماس باشید",
    "contact.getInTouchCopy":
      "برای همکاری یا فرصت‌های شغلی خوشحال می‌شوم پیام بدهید.",
    "contact.address": "آدرس",
    "contact.emailLabel": "ایمیل",
    "theme.light": "روشن",
    "theme.dark": "تاریک",
    "lang.en": "EN",
    "lang.fa": "FA",
  },
};
