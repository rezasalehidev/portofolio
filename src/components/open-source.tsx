import React, { useMemo, useState } from "react";

interface OssFeature {
  title: string;
  text: string;
  icon: string;
}

type OssStack = "angular" | "react-native" | "react" | "nodejs";
type OssFilter = "all" | OssStack;

interface OssPackage {
  name: string;
  version: string;
  icon: string;
  lead: string;
  badges: string[];
  stacks: OssStack[];
  features: OssFeature[];
  installCmd: string;
  npmUrl: string;
  githubUrl: string;
}

const FILTERS: { key: OssFilter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "nodejs", label: "Node.js" },
  { key: "angular", label: "Angular" },
  { key: "react-native", label: "React Native / Expo" },
  { key: "react", label: "React" },
];

const PACKAGES: OssPackage[] = [
  {
    name: "react-native-devpulse",
    version: "0.1.0",
    icon: "fa-heartbeat",
    lead:
      "Zero-native-dependency developer tools for React Native & Expo. Stream network traffic, inspect element trees & layout bounds, view logs and errors, edit storage, monitor FPS, track state stores, and run custom commands from a local dark-mode browser dashboard.",
    badges: ["React Native", "Expo", "Zero native deps", "TypeScript"],
    stacks: ["react-native"],
    features: [
      {
        title: "Network Inspector",
        text: "Intercept fetch & XHR, redact secrets, copy cURL, and replay requests from the browser.",
        icon: "fa-exchange",
      },
      {
        title: "Element & Layout",
        text: "Browse the React Fiber tree, touch-to-inspect on device, and live-tweak styles.",
        icon: "fa-crosshairs",
      },
      {
        title: "Storage & State",
        text: "Edit AsyncStorage / MMKV keys live and track Zustand or Redux snapshots.",
        icon: "fa-database",
      },
      {
        title: "Logs, Perf & Commands",
        text: "Console + global errors, JS FPS, benchmarks, and custom debug commands.",
        icon: "fa-tachometer",
      },
    ],
    installCmd: "npm install -D react-native-devpulse",
    npmUrl: "https://www.npmjs.com/package/react-native-devpulse",
    githubUrl: "https://github.com/rezasalehidev/DevPulseInspector",
  },
  {
    name: "easy-threejs",
    version: "0.1.0",
    icon: "fa-cube",
    lead:
      "Simple yet full-powered Three.js for React Native, Expo, and React.js. One unified API for 3D scenes and GLTF/GLB models — studio lighting presets, touch & mouse orbit controls, raycast picking, React hooks, and automatic GPU disposal.",
    badges: ["Three.js", "React Native", "Expo", "React.js", "TypeScript"],
    stacks: ["react-native", "react"],
    features: [
      {
        title: "Cross-Platform Canvas",
        text: "Same API on web and mobile — expo-gl shims on RN, HTML canvas on React.js.",
        icon: "fa-desktop",
      },
      {
        title: "ModelViewer",
        text: "Drop-in GLTF/GLB viewer with auto-fit, studio lighting, and orbit controls.",
        icon: "fa-picture-o",
      },
      {
        title: "Orbit & Picking",
        text: "Unified touch/mouse orbit, pinch zoom, pan, and onObjectPress raycasting.",
        icon: "fa-hand-pointer-o",
      },
      {
        title: "Hooks & Disposal",
        text: "useFrame, useThree, useModel — plus automatic GPU resource cleanup on unmount.",
        icon: "fa-recycle",
      },
    ],
    installCmd: "npm install easy-threejs three",
    npmUrl: "https://www.npmjs.com/package/easy-threejs",
    githubUrl: "https://github.com/rezasalehidev/easy-threejs",
  },
  {
    name: "rn-security-check",
    version: "0.1.0",
    icon: "fa-shield",
    lead:
      "AST-powered security auditor & auto-fixer for React Native, Expo, Next.js, and React.js. Catch insecure token storage, permissive WebViews, manifest vulnerabilities, exposed public env secrets, cleartext HTTP, and XSS sinks — with a 0–100 Security Score, --fix remediation, and SARIF output for CI.",
    badges: ["React Native", "Expo", "Next.js", "Security", "CLI"],
    stacks: ["react-native", "react"],
    features: [
      {
        title: "Mobile-first Rules",
        text: "Flags AsyncStorage/MMKV tokens, WebView props, Linking.openURL, AndroidManifest & Info.plist risks.",
        icon: "fa-mobile",
      },
      {
        title: "React & Next Checks",
        text: "Detects dangerouslySetInnerHTML, eval, tabnabbing, and EXPO_PUBLIC_ / NEXT_PUBLIC_ / VITE_ secret leaks.",
        icon: "fa-code",
      },
      {
        title: "Score & Auto-fix",
        text: "0–100 Security Score with grade A–F, concrete fix snippets, and safe --fix edits.",
        icon: "fa-magic",
      },
      {
        title: "CI / SARIF Ready",
        text: "JSON and SARIF v2.1.0 output for GitHub Code Scanning and fail-on severity gates.",
        icon: "fa-github",
      },
    ],
    installCmd: "npm install -D rn-security-check",
    npmUrl: "https://www.npmjs.com/package/rn-security-check",
    githubUrl: "https://github.com/rezasalehidev/rn-security-check",
  },
  {
    name: "ngx-form-zod",
    version: "0.1.0",
    icon: "fa-wpforms",
    lead:
      "Zero-boilerplate, strictly typed Zod schema bridge for Angular Reactive Forms & Signals. Generate typed FormGroup/FormArray trees from Zod schemas, map .refine() cross-field errors onto child controls, track state with Signals, and persist drafts safely in SSR / Zoneless apps.",
    badges: ["Angular", "Zod", "Signals", "Reactive Forms", "SSR"],
    stacks: ["angular"],
    features: [
      {
        title: "Schema → FormGroup",
        text: "One Zod schema becomes a typed FormGroup/FormArray with defaults and validators.",
        icon: "fa-sitemap",
      },
      {
        title: "Cross-field Errors",
        text: "Maps .refine() / .superRefine() path issues onto the right child control automatically.",
        icon: "fa-link",
      },
      {
        title: "Signal Helpers",
        text: "values(), errors(), isValid(), isSubmitting() with DestroyRef cleanup built in.",
        icon: "fa-bolt",
      },
      {
        title: "SSR Draft Persist",
        text: "persistForm() guards browser storage, debounces writes, and excludes sensitive fields.",
        icon: "fa-floppy-o",
      },
    ],
    installCmd: "npm install ngx-form-zod zod",
    npmUrl: "https://www.npmjs.com/package/ngx-form-zod",
    githubUrl: "https://github.com/rezasalehidev/ngx-form-zod",
  },
  {
    name: "ng-zoneless-check",
    version: "0.1.0",
    icon: "fa-search",
    lead:
      "AST-powered Zoneless & SSR/Hydration readiness auditor for Angular 18+. Detects NgZone dependencies, missing OnPush, SSR browser leaks, unclosed subscriptions, and template anti-patterns — with a 0–100 Readiness Score, --fix migrations, and SARIF output for CI.",
    badges: ["Angular", "Zoneless", "SSR", "Hydration", "CLI"],
    stacks: ["angular"],
    features: [
      {
        title: "Zoneless Rules",
        text: "Flags NgZone APIs, missing OnPush, zone.js polyfills, and global error listener gaps.",
        icon: "fa-ban",
      },
      {
        title: "SSR & Hydration",
        text: "Catches unguarded window/document/localStorage access and missing withEventReplay().",
        icon: "fa-server",
      },
      {
        title: "Template Analysis",
        text: "Pairs .html with component class — Signal-aware, catches method calls and missing track.",
        icon: "fa-file-code-o",
      },
      {
        title: "Score & Auto-fix",
        text: "0–100 Readiness Score with grade A–F, safe --fix edits, and SARIF for GitHub scanning.",
        icon: "fa-magic",
      },
    ],
    installCmd: "npm install -D ng-zoneless-check",
    npmUrl: "https://www.npmjs.com/package/ng-zoneless-check",
    githubUrl: "https://github.com/rezasalehidev/ng-zoneless-check",
  },
  {
    name: "node-env-doctor",
    version: "0.1.0",
    icon: "fa-stethoscope",
    lead:
      "Type-safe runtime environment validator + AST-powered .env drift, secret leak, and .env.example sync CLI for Node.js, Next.js, Vite, and TypeScript. Validate env on boot with defineEnv, catch undeclared process.env keys, and sync .env.example automatically.",
    badges: ["Node.js", "TypeScript", "dotenv", "Next.js", "CLI"],
    stacks: ["nodejs", "react"],
    features: [
      {
        title: "Runtime defineEnv",
        text: "Schema validation on boot with strict TS inference, freeze, and secret masking.",
        icon: "fa-lock",
      },
      {
        title: "AST Drift Scan",
        text: "Finds process.env / import.meta.env usage and compares against .env.example.",
        icon: "fa-search",
      },
      {
        title: "Sync & Fix",
        text: "node-env-doctor sync updates .env.example; --fix repairs missing .gitignore rules.",
        icon: "fa-magic",
      },
      {
        title: "Secret Hygiene",
        text: "Flags leaked secrets, public-prefix secrets (NEXT_PUBLIC_*), and Env Health Score.",
        icon: "fa-shield",
      },
    ],
    installCmd: "npm install node-env-doctor",
    npmUrl: "https://www.npmjs.com/package/node-env-doctor",
    githubUrl: "https://github.com/rezasalehidev/env-doctor",
  },
  {
    name: "node-security-check",
    version: "0.1.0",
    icon: "fa-shield",
    lead:
      "AST-powered backend security auditor for Node.js, Express, Fastify, Hono, Koa, and NestJS. Catch SQL injection, SSRF, command injection, path traversal, weak JWT/crypto, insecure CORS, and hardcoded secrets — with a 0–100 Security Score, --fix, and SARIF output.",
    badges: ["Node.js", "Express", "NestJS", "Security", "CLI"],
    stacks: ["nodejs"],
    features: [
      {
        title: "Injection & SSRF",
        text: "Detects SQL/command injection, eval/vm, SSRF, path traversal, and ReDoS risks.",
        icon: "fa-bug",
      },
      {
        title: "Auth & Crypto",
        text: "Flags weak JWT verify, hardcoded secrets, md5/sha1, and TLS rejectUnauthorized:false.",
        icon: "fa-key",
      },
      {
        title: "HTTP Hardening",
        text: "Catches permissive CORS + credentials, missing Helmet, and insecure cookies.",
        icon: "fa-lock",
      },
      {
        title: "CI / SARIF Ready",
        text: "Score + grade, safe --fix, Dockerfile/gitignore checks, and SARIF for GitHub scanning.",
        icon: "fa-github",
      },
    ],
    installCmd: "npm install -D node-security-check",
    npmUrl: "https://www.npmjs.com/package/node-security-check",
    githubUrl: "https://github.com/rezasalehidev/node-security-check",
  },
];

const copyInstall = (command: string): void => {
  if (navigator.clipboard?.writeText) {
    void navigator.clipboard.writeText(command);
  }
};

const PackageCard = ({
  pkg,
  index,
}: {
  pkg: OssPackage;
  index: number;
}): JSX.Element => (
  <article
    className="oss-card"
    data-aos="fade-up"
    data-aos-delay={Math.min(100 + index * 80, 320)}
  >
    <div className="oss-card-top">
      <div className="oss-brand">
        <span className="oss-brand-mark" aria-hidden="true">
          <i className={`fa ${pkg.icon}`} />
        </span>
        <div>
          <p className="oss-eyebrow">npm package · v{pkg.version}</p>
          <h3 className="oss-title">{pkg.name}</h3>
        </div>
      </div>
      <div className="oss-badges">
        {pkg.badges.map((badge) => (
          <span key={badge} className="oss-badge">
            {badge}
          </span>
        ))}
      </div>
    </div>

    <p className="oss-lead">{pkg.lead}</p>

    <ul className="oss-features">
      {pkg.features.map((feature) => (
        <li key={feature.title}>
          <span className="oss-feature-icon" aria-hidden="true">
            <i className={`fa ${feature.icon}`} />
          </span>
          <div>
            <strong>{feature.title}</strong>
            <span>{feature.text}</span>
          </div>
        </li>
      ))}
    </ul>

    <div className="oss-install">
      <code>{pkg.installCmd}</code>
      <button
        type="button"
        className="oss-copy"
        onClick={() => copyInstall(pkg.installCmd)}
        title="Copy install command"
      >
        <i className="fa fa-clone" aria-hidden="true" />
        Copy
      </button>
    </div>

    <div className="oss-actions">
      <a
        className="oss-btn oss-btn--primary"
        href={pkg.npmUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <i className="fa fa-cube" aria-hidden="true" />
        View on npm
      </a>
      <a
        className="oss-btn oss-btn--ghost"
        href={pkg.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <i className="fa fa-github" aria-hidden="true" />
        GitHub
      </a>
      <a
        className="oss-btn oss-btn--ghost"
        href={`${pkg.githubUrl}#readme`}
        target="_blank"
        rel="noopener noreferrer"
      >
        Docs
        <span aria-hidden="true"> →</span>
      </a>
    </div>
  </article>
);

export const OpenSource = (): JSX.Element => {
  const [filter, setFilter] = useState<OssFilter>("all");

  const visiblePackages = useMemo(
    () =>
      filter === "all"
        ? PACKAGES
        : PACKAGES.filter((pkg) => pkg.stacks.includes(filter)),
    [filter]
  );

  return (
    <div id="open-source">
      <div className="container">
        <div className="section-title text-center" data-aos="fade-up">
          <h2>Open Source</h2>
          <p>
            Packages I publish for Node.js, Angular, React, React Native, and
            Three.js communities — free, MIT-licensed, and built for real product
            work.
          </p>
        </div>

        <div
          className="oss-filters"
          role="tablist"
          aria-label="Filter open source packages"
          data-aos="fade-up"
          data-aos-delay="80"
        >
          {FILTERS.map((item) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={filter === item.key}
              className={`oss-filter${filter === item.key ? " is-active" : ""}`}
              onClick={() => setFilter(item.key)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="oss-list">
          {visiblePackages.map((pkg, index) => (
            <PackageCard key={pkg.name} pkg={pkg} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
};
