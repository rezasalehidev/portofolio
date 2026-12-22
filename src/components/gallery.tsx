import React, { useMemo, useState } from "react";
import type {
  ProjectCategory,
  ProjectItem,
  ProjectStack,
} from "../types/portfolio";
import { useLocale } from "../context/locale-context";
import type { UiKey } from "../i18n/ui";

const projects: ProjectItem[] = [
  {
    href: "https://www.tryboxy.com/en/",
    title: "Boxy",
    description: "Shipping and delivery platform",
    category: "web",
    stacks: ["react"],
    tags: ["Logistics", "React", "Vue"],
  },
  {
    href: "https://www.gbtmarket.com",
    title: "GBT Market",
    description:
      "Trading platform providing fast, secure access to global financial markets",
    category: "web",
    stacks: ["react"],
    tags: ["Trading", "Fintech", "React"],
  },
  {
    href: "https://propertyflow-neon.vercel.app/",
    title: "PropertyFlow",
    description: "Real estate CRM dashboard for listings and client pipelines",
    category: "web",
    stacks: ["angular"],
    tags: ["CRM", "Real Estate", "Angular"],
  },
  {
    href: "https://www.agileful.com",
    title: "Agileful",
    description:
      "AI automation, digitalisation, and software for growing companies",
    category: "web",
    stacks: ["react"],
    tags: ["AI", "Automation", "React"],
  },
  {
    href: "https://www.apsy.com",
    title: "Apsy",
    description: "Product platform for building and shipping digital apps",
    category: "web",
    stacks: ["react"],
    tags: ["Platform", "Product", "React"],
  },
  {
    href: "https://www.apsaaz.com",
    title: "Apsaaz",
    description: "Company website for Apsaaz product and services",
    category: "web",
    stacks: ["vue"],
    tags: ["Company", "Web", "Vue"],
  },
  {
    href: "http://chime-beauty.com/",
    title: "Chime Beauty",
    description: "E-commerce storefront for cosmetic products",
    category: "web",
    stacks: ["react"],
    tags: ["E-commerce", "React"],
  },
  {
    href: "https://staging.loopa.dev/",
    title: "Loopa",
    description: "AI-powered problem solver platform",
    category: "web",
    stacks: ["react"],
    tags: ["AI", "SaaS", "React"],
  },
  {
    href: "https://vip.myknitnet.com/login",
    title: "myKnitnet",
    description: "Monitoring and operations solution",
    category: "web",
    stacks: ["vue"],
    tags: ["Monitoring", "Vue"],
  },
  {
    href: "https://heyhudu.com/",
    title: "Hudu",
    description: "Product platform for teams and workflows",
    category: "web",
    stacks: ["react"],
    tags: ["Product", "React"],
  },
  {
    href: "https://qa.socialorder.io/",
    title: "Social Order",
    description: "Ordering and fulfillment platform",
    category: "web",
    stacks: ["react"],
    tags: ["Ordering", "React"],
  },
  {
    href: "https://fjalla.net/",
    title: "Fjalla",
    description: "Music and video streaming platform",
    category: "web",
    stacks: ["react"],
    tags: ["Streaming", "React"],
  },
  {
    href: "https://angular-jira.vercel.app/dashboard",
    title: "Angular Jira",
    description: "Issue tracking dashboard inspired by Jira workflows",
    category: "web",
    stacks: ["angular"],
    tags: ["Angular", "Productivity"],
  },
  {
    href: "https://cafebazaar.ir/developer/347168781117",
    title: "Cafe Bazaar Apps",
    description:
      "Android apps published on Cafe Bazaar by Iran Zamin programming group",
    category: "mobile",
    tags: ["Android", "Cafe Bazaar"],
  },
  {
    href: "https://play.google.com/store/apps/details?id=com.tryboxy.merchant&hl=en",
    title: "Boxy Android",
    description: "Merchant delivery app for Android",
    category: "mobile",
    tags: ["Android", "Logistics"],
  },
  {
    href: "https://apps.apple.com/us/app/boxy-%D8%A8%D9%88%D9%83%D8%B3%D9%8A/id6739261592",
    title: "Boxy iOS",
    description: "Merchant delivery app for iOS",
    category: "mobile",
    tags: ["iOS", "Logistics"],
  },
  {
    href: "https://apps.apple.com/ca/app/fjalla/id6670492390",
    title: "Fjalla iOS",
    description: "Music and video streaming app for iOS",
    category: "mobile",
    tags: ["iOS", "Streaming"],
  },
  {
    href: "https://play.google.com/store/apps/details?id=fjalla.net.fjalla_fan_mobile&hl=en",
    title: "Fjalla Android",
    description: "Music and video streaming app for Android",
    category: "mobile",
    tags: ["Android", "Streaming"],
  },
  {
    href: "https://play.google.com/store/apps/details?id=com.kma.appy",
    title: "Appy",
    description: "Mobile application available on Google Play",
    category: "mobile",
    tags: ["Android"],
  },
  {
    href: "https://play.google.com/store/apps/details?id=io.apsy.chimebeauty&hl=de_CH&gl=US",
    title: "Chime Beauty App",
    description: "Mobile shopping experience for cosmetic products",
    category: "mobile",
    tags: ["Android"],
  },
  {
    href: "https://play.google.com/store/apps/details?id=io.apsy.socialmodel",
    title: "Social App",
    description: "Social networking mobile application",
    category: "mobile",
    tags: ["Android"],
  },
  {
    href: "https://play.google.com/store/apps/details?id=com.asociar.ecomm",
    title: "Apsy E-comm",
    description: "Mobile e-commerce shopping app",
    category: "mobile",
    tags: ["Android"],
  },
  {
    href: "https://play.google.com/store/apps/details?id=io.apsy.edu",
    title: "Apsy Edu",
    description: "Education and learning mobile application",
    category: "mobile",
    tags: ["Android", "Education"],
  },
  {
    href: "https://t.me/MyChessPlayBot",
    title: "MyChessPlayBot",
    description: "Telegram bot for playing chess with friends and opponents",
    category: "bots",
    tags: ["Telegram", "Chess"],
  },
  {
    href: "https://car-simulate.vercel.app/",
    title: "RADIN Atelier",
    description:
      "Luxury automotive 3D studio for configuring supercars in real time",
    category: "web",
    stacks: ["react"],
    tags: ["Automotive", "3D", "React"],
  },
  {
    href: "https://osoulicustoms-website.vercel.app/",
    title: "Osouli Customs",
    description: "Landing page for a customs and shipping services business",
    category: "web",
    stacks: ["react"],
    tags: ["Landing", "Customs", "React"],
  },
  {
    href: "https://realestatevelora.vercel.app/",
    title: "RealEstate Velora",
    description: "Buy, sell, and rent property marketplace",
    category: "web",
    stacks: ["react"],
    tags: ["Real Estate", "Marketplace", "React"],
  },
  {
    href: "https://mntn-landing-gules.vercel.app/",
    title: "MNTN Hiking Guide",
    description:
      "Angular landing page for a hiking guide — trail levels, gear tips, and mountain adventure storytelling",
    category: "web",
    stacks: ["angular"],
    tags: ["Angular", "Landing", "Hiking"],
  },
  {
    href: "https://hydra-landing-seven.vercel.app/",
    title: "Hydra VR",
    description:
      "Angular marketing site for a VR studio — immersive hero, services, tech stack, and build process",
    category: "web",
    stacks: ["angular"],
    tags: ["Angular", "Landing", "VR"],
  },
  {
    href: "https://grand0-hotel.vercel.app/",
    title: "Grand Hotel",
    description:
      "Angular hotel booking landing with featured stays, ratings, and nearby property discovery",
    category: "web",
    stacks: ["angular"],
    tags: ["Angular", "Landing", "Hotel"],
  },
  {
    href: "https://gol-o0-giah.vercel.app/",
    title: "Gol o Giah",
    description:
      "Angular storefront landing for a flowers and plants shop with a clean product-focused layout",
    category: "web",
    stacks: ["angular"],
    tags: ["Angular", "Landing", "E-commerce"],
  },
  {
    href: "https://real0-estate-landing.vercel.app/",
    title: "Estatein",
    description:
      "Angular real-estate landing with featured listings, client stories, FAQs, and property search CTAs",
    category: "web",
    stacks: ["angular"],
    tags: ["Angular", "Landing", "Real Estate"],
  },
  {
    href: "https://www.npmjs.com/package/react-native-devpulse",
    title: "react-native-devpulse",
    description:
      "Zero-native-dependency RN/Expo devtools: network, inspector, storage, logs, state & custom commands",
    category: "open-source",
    stacks: ["react-native"],
    tags: ["npm", "React Native", "DevTools"],
  },
  {
    href: "https://www.npmjs.com/package/easy-threejs",
    title: "easy-threejs",
    description:
      "Cross-platform Three.js toolkit for React Native, Expo & React.js — ModelViewer, orbit controls, hooks, auto GPU disposal",
    category: "open-source",
    stacks: ["react-native", "react"],
    tags: ["npm", "Three.js", "React Native"],
  },
  {
    href: "https://www.npmjs.com/package/rn-security-check",
    title: "rn-security-check",
    description:
      "AST-powered security auditor & auto-fixer for React Native, Expo, Next.js, and React.js",
    category: "open-source",
    stacks: ["react-native", "react"],
    tags: ["npm", "Security", "CLI"],
  },
  {
    href: "https://www.npmjs.com/package/ngx-form-zod",
    title: "ngx-form-zod",
    description:
      "Typed Zod bridge for Angular Reactive Forms & Signals — FormGroup generation, cross-field errors, SSR-safe drafts",
    category: "open-source",
    stacks: ["angular"],
    tags: ["npm", "Angular", "Zod"],
  },
  {
    href: "https://www.npmjs.com/package/ng-zoneless-check",
    title: "ng-zoneless-check",
    description:
      "AST-powered Zoneless & SSR/Hydration readiness auditor for Angular 18+ with score, --fix, and SARIF",
    category: "open-source",
    stacks: ["angular"],
    tags: ["npm", "Angular", "Zoneless"],
  },
  {
    href: "https://www.npmjs.com/package/ngx-easy-datepicker",
    title: "ngx-easy-datepicker",
    description:
      "Signal-first Angular datepicker — single/range/time, Gregorian & Jalali, Zoneless & SSR-safe, zero deps",
    category: "open-source",
    stacks: ["angular"],
    tags: ["npm", "Angular", "Datepicker"],
  },
  {
    href: "https://www.npmjs.com/package/ngx-easy-timepicker",
    title: "ngx-easy-timepicker",
    description:
      "Signal-first Angular timepicker — wheel, analog dial, slot grid, range, dark mode, zero deps",
    category: "open-source",
    stacks: ["angular"],
    tags: ["npm", "Angular", "Timepicker"],
  },
  {
    href: "https://www.npmjs.com/package/ngx-easy-motion",
    title: "ngx-easy-motion",
    description:
      "GSAP-style Angular animation engine — tweens, timelines, ScrollTrigger, spring, zero deps",
    category: "open-source",
    stacks: ["angular"],
    tags: ["npm", "Angular", "Animation"],
  },
  {
    href: "https://www.npmjs.com/package/angular-smart-table-pro",
    title: "angular-smart-table-pro",
    description:
      "Signal-first Angular DataGrid — server pagination/sort/filter, virtual scroll, Excel/CSV export",
    category: "open-source",
    stacks: ["angular"],
    tags: ["npm", "Angular", "DataGrid"],
  },
  {
    href: "https://www.npmjs.com/package/angular-file-upload-pro",
    title: "angular-file-upload-pro",
    description:
      "Signal-first Angular uploader — drag & drop, chunked pause/resume, progress/ETA, zero deps",
    category: "open-source",
    stacks: ["angular"],
    tags: ["npm", "Angular", "Upload"],
  },
  {
    href: "https://www.npmjs.com/package/ng-webgl",
    title: "ng-webgl",
    description:
      "Lightweight WebGL 1/2 framework for TypeScript & Angular — shaders, FBO/MRT, Signals, SSR-safe",
    category: "open-source",
    stacks: ["angular"],
    tags: ["npm", "Angular", "WebGL"],
  },
  {
    href: "https://www.npmjs.com/package/node-env-doctor",
    title: "node-env-doctor",
    description:
      "Type-safe env validator + AST .env drift/secret-leak CLI for Node.js, Next.js, and TypeScript",
    category: "open-source",
    stacks: ["nodejs"],
    tags: ["npm", "Node.js", "dotenv"],
  },
  {
    href: "https://www.npmjs.com/package/node-security-check",
    title: "node-security-check",
    description:
      "AST-powered backend security auditor for Node.js, Express, Fastify, Hono, and NestJS",
    category: "open-source",
    stacks: ["nodejs"],
    tags: ["npm", "Node.js", "Security"],
  },
  {
    href: "https://www.npmjs.com/package/cron-guard-pro",
    title: "cron-guard-pro",
    description:
      "Zero-dep cron overlap guard — Redis distributed locks, timeouts, retry, multi-worker safe",
    category: "open-source",
    stacks: ["nodejs"],
    tags: ["npm", "Node.js", "Cron"],
  },
  {
    href: "https://www.npmjs.com/package/log-sanitizer-pro",
    title: "log-sanitizer-pro",
    description:
      "Zero-dep log sanitizer for Node/Pino/Winston — masks secrets, JWTs, API keys, emails",
    category: "open-source",
    stacks: ["nodejs"],
    tags: ["npm", "Node.js", "Security"],
  },
  {
    href: "https://www.npmjs.com/package/api-drift-detector",
    title: "api-drift-detector",
    description:
      "Zero-dep API schema drift detector — breaking change classification, HTML & CI JSON reports",
    category: "open-source",
    stacks: ["nodejs"],
    tags: ["npm", "Node.js", "API"],
  },
  {
    href: "https://www.npmjs.com/package/nestjs-webhooks-pro",
    title: "nestjs-webhooks-pro",
    description:
      "NestJS inbound webhook verify + outbound signed delivery — HMAC presets, replay/dedupe, retries, circuit breaker",
    category: "open-source",
    stacks: ["nodejs"],
    tags: ["npm", "NestJS", "Webhooks"],
  },
  {
    href: "https://www.npmjs.com/package/nestjs-idempotency-pro",
    title: "nestjs-idempotency-pro",
    description:
      "NestJS Idempotency-Key engine — payload fingerprinting, in-flight lock, response replay, Memory/Redis",
    category: "open-source",
    stacks: ["nodejs"],
    tags: ["npm", "NestJS", "Idempotency"],
  },
  {
    href: "https://pypi.org/project/django-security-check/",
    title: "django-security-check",
    description:
      "AST-powered security auditor & auto-fixer for Django and DRF with score, --fix, and SARIF",
    category: "open-source",
    stacks: ["django"],
    tags: ["PyPI", "Django", "Security"],
  },
  {
    href: "https://pypi.org/project/django-migrate-doctor/",
    title: "django-migrate-doctor",
    description:
      "Zero-downtime Django migration linter — locking AddField, destructive drops, and merge conflicts",
    category: "open-source",
    stacks: ["django"],
    tags: ["PyPI", "Django", "Migrations"],
  },
];

type FilterKey = "all" | ProjectCategory;
type StackFilter = "all" | ProjectStack;

const FILTER_KEYS: { key: FilterKey; labelKey: UiKey }[] = [
  { key: "all", labelKey: "projects.all" },
  { key: "web", labelKey: "projects.web" },
  { key: "mobile", labelKey: "projects.mobile" },
  { key: "bots", labelKey: "projects.bots" },
  { key: "open-source", labelKey: "projects.openSource" },
];

const WEB_STACK_FILTERS: { key: StackFilter; labelKey: UiKey }[] = [
  { key: "all", labelKey: "projects.stackAll" },
  { key: "angular", labelKey: "projects.stackAngular" },
  { key: "react", labelKey: "projects.stackReact" },
  { key: "vue", labelKey: "projects.stackVue" },
];

const OSS_STACK_FILTERS: { key: StackFilter; labelKey: UiKey }[] = [
  { key: "all", labelKey: "projects.stackAll" },
  { key: "angular", labelKey: "projects.stackAngular" },
  { key: "react", labelKey: "projects.stackReact" },
  { key: "react-native", labelKey: "projects.stackReactNative" },
  { key: "nodejs", labelKey: "projects.stackNode" },
  { key: "django", labelKey: "projects.stackDjango" },
];

const CATEGORY_LABEL_KEYS: Record<ProjectCategory, UiKey> = {
  web: "projects.web",
  mobile: "projects.mobile",
  bots: "projects.bots",
  "open-source": "projects.openSource",
};

const STACK_LABEL_KEYS: Record<ProjectStack, UiKey> = {
  angular: "projects.stackAngular",
  react: "projects.stackReact",
  vue: "projects.stackVue",
  "react-native": "projects.stackReactNative",
  nodejs: "projects.stackNode",
  django: "projects.stackDjango",
};

const stackFiltersFor = (
  filter: FilterKey
): { key: StackFilter; labelKey: UiKey }[] => {
  if (filter === "web") return WEB_STACK_FILTERS;
  if (filter === "open-source") return OSS_STACK_FILTERS;
  return [];
};

const getPreviewHost = (href: string): string => {
  try {
    return new URL(href).hostname.replace(/^www\./, "");
  } catch {
    return href;
  }
};

const ProjectPreview = ({
  project,
}: {
  project: ProjectItem;
}): JSX.Element => {
  const host = getPreviewHost(project.href);

  if (project.category === "mobile") {
    return (
      <div className="portfolio-preview portfolio-preview--phone" aria-hidden="true">
        <div className="portfolio-preview-phone">
          <span className="portfolio-preview-notch" />
          <div className="portfolio-preview-screen">
            <span className="portfolio-preview-icon">
              <i className="fa fa-mobile" />
            </span>
            <span className="portfolio-preview-name">{project.title}</span>
            <span className="portfolio-preview-meta">Mobile app</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.category === "bots") {
    return (
      <div className="portfolio-preview portfolio-preview--bot" aria-hidden="true">
        <div className="portfolio-preview-chat">
          <div className="portfolio-preview-chat-header">
            <span className="portfolio-preview-icon">
              <i className="fa fa-paper-plane" />
            </span>
            <div>
              <span className="portfolio-preview-name">{project.title}</span>
              <span className="portfolio-preview-meta">@{project.title}</span>
            </div>
          </div>
          <div className="portfolio-preview-chat-body">
            <span className="portfolio-preview-bubble portfolio-preview-bubble--bot">
              Ready to play chess?
            </span>
            <span className="portfolio-preview-bubble portfolio-preview-bubble--user">
              /start
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (project.category === "open-source") {
    return (
      <div
        className="portfolio-preview portfolio-preview--oss"
        aria-hidden="true"
      >
        <div className="portfolio-preview-window">
          <div className="portfolio-preview-chrome">
            <span />
            <span />
            <span />
            <em>npmjs.com</em>
          </div>
          <div className="portfolio-preview-screen portfolio-preview-screen--oss">
            <span className="portfolio-preview-icon">
              <i className="fa fa-cube" />
            </span>
            <span className="portfolio-preview-name">{project.title}</span>
            <span className="portfolio-preview-meta">npm package</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="portfolio-preview portfolio-preview--browser" aria-hidden="true">
      <div className="portfolio-preview-window">
        <div className="portfolio-preview-chrome">
          <span />
          <span />
          <span />
          <em>{host}</em>
        </div>
        <div className="portfolio-preview-screen portfolio-preview-screen--web">
          <span className="portfolio-preview-icon">
            <i className="fa fa-globe" />
          </span>
          <span className="portfolio-preview-name">{project.title}</span>
          <span className="portfolio-preview-meta">{host}</span>
        </div>
      </div>
    </div>
  );
};

export const Gallery = (): JSX.Element => {
  const { t, isRtl } = useLocale();
  const [filter, setFilter] = useState<FilterKey>("all");
  const [stackFilter, setStackFilter] = useState<StackFilter>("all");

  const showStackFilters = filter === "web" || filter === "open-source";

  const activeStackFilters = useMemo(
    () => stackFiltersFor(filter),
    [filter]
  );

  const visibleProjects = useMemo(() => {
    const byCategory =
      filter === "all"
        ? projects
        : projects.filter((project) => project.category === filter);

    if (!showStackFilters || stackFilter === "all") {
      return byCategory;
    }

    return byCategory.filter((project) =>
      project.stacks?.includes(stackFilter)
    );
  }, [filter, showStackFilters, stackFilter]);

  const handleCategoryChange = (next: FilterKey): void => {
    setFilter(next);
    setStackFilter("all");
  };

  return (
    <div id="portfolio" className="text-center">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <h2>{t("projects.title")}</h2>
          <p className="portfolio-note" data-aos="fade-up" data-aos-delay="100">
            {t("projects.note")}
          </p>
          <p className="portfolio-note portfolio-note--vpn" data-aos="fade-up" data-aos-delay="150">
            {t("projects.vpn")}
          </p>
        </div>

        <div
          className="portfolio-filter-groups"
          data-aos="fade-up"
          data-aos-delay="150"
        >
          <div
            className="portfolio-filters"
            role="tablist"
            aria-label="Filter projects"
          >
            {FILTER_KEYS.map((item) => (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={filter === item.key}
                className={`portfolio-filter${
                  filter === item.key ? " is-active" : ""
                }`}
                onClick={() => handleCategoryChange(item.key)}
              >
                {t(item.labelKey)}
              </button>
            ))}
          </div>

          {showStackFilters ? (
            <div
              className="portfolio-filters portfolio-filters--stack"
              role="tablist"
              aria-label="Filter by stack"
            >
              {activeStackFilters.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={stackFilter === item.key}
                  className={`portfolio-filter portfolio-filter--stack${
                    stackFilter === item.key ? " is-active" : ""
                  }`}
                  onClick={() => setStackFilter(item.key)}
                >
                  {t(item.labelKey)}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {(filter === "all" || filter === "mobile") && (
          <a
            className="portfolio-bazaar-banner"
            href="https://cafebazaar.ir/developer/347168781117"
            target="_blank"
            rel="noopener noreferrer"
            data-aos="fade-up"
            data-aos-delay="180"
          >
            <span className="portfolio-bazaar-icon" aria-hidden="true">
              <i className="fa fa-android" />
            </span>
            <span className="portfolio-bazaar-copy">
              <strong>{t("projects.bazaarTitle")}</strong>
              <em>{t("projects.bazaarCopy")}</em>
            </span>
            <span className="portfolio-bazaar-cta">
              {t("projects.bazaarCta")}
              <span aria-hidden="true">{isRtl ? " ←" : " →"}</span>
            </span>
          </a>
        )}

        <div className="portfolio-grid">
          {visibleProjects.map((project, index) => (
            <article
              key={project.title}
              className="portfolio-card"
              data-aos="fade-up"
              data-aos-delay={Math.min(index * 60, 360)}
            >
              <a
                className="portfolio-card-link"
                href={project.href}
                title={`Open ${project.title}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div
                  className={`portfolio-card-media portfolio-card-media--${project.category}`}
                >
                  <span className="portfolio-card-badge">
                    {t(CATEGORY_LABEL_KEYS[project.category])}
                  </span>
                  {project.stacks?.length ? (
                    <div className="portfolio-card-stacks">
                      {project.stacks.map((stackKey) => (
                        <span
                          key={stackKey}
                          className={`portfolio-card-stack portfolio-card-stack--${stackKey}`}
                        >
                          {t(STACK_LABEL_KEYS[stackKey])}
                        </span>
                      ))}
                    </div>
                  ) : null}
                  <ProjectPreview project={project} />
                </div>
                <div className="portfolio-card-body">
                  <h3 className="portfolio-card-title">{project.title}</h3>
                  {project.description ? (
                    <p className="portfolio-card-desc">{project.description}</p>
                  ) : null}
                  {project.tags?.length ? (
                    <ul className="portfolio-card-tags">
                      {project.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  ) : null}
                  <span className="portfolio-card-cta">
                    {t("projects.view")}
                    <span aria-hidden="true">{isRtl ? " ←" : " →"}</span>
                  </span>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
