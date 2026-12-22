import React, { useMemo, useState } from "react";
import { useLocale } from "../context/locale-context";
import type { UiKey } from "../i18n/ui";

interface OssFeature {
  title: string;
  text: string;
  icon: string;
}

type OssLayer = "frontend" | "backend";
type OssStack = "angular" | "react-native" | "react" | "nodejs" | "django";
type OssFilter = "all" | OssStack;
type OssRegistry = "npm" | "pypi";

interface OssPackage {
  name: string;
  version: string;
  icon: string;
  lead: string;
  badges: string[];
  layer: OssLayer;
  stacks: OssStack[];
  features: OssFeature[];
  installCmd: string;
  registry: OssRegistry;
  packageUrl: string;
  githubUrl: string;
}

const LAYER_FILTERS: { key: "all" | OssLayer; labelKey: UiKey }[] = [
  { key: "all", labelKey: "oss.all" },
  { key: "frontend", labelKey: "oss.frontend" },
  { key: "backend", labelKey: "oss.backend" },
];

const FRONTEND_STACKS: OssStack[] = ["angular", "react-native", "react"];
const BACKEND_STACKS: OssStack[] = ["nodejs", "django"];

const STACK_FILTERS: { key: OssFilter; label: string; labelKey?: UiKey }[] = [
  { key: "all", label: "All stacks", labelKey: "oss.allStacks" },
  { key: "django", label: "Django" },
  { key: "nodejs", label: "Node.js" },
  { key: "angular", label: "Angular" },
  { key: "react-native", label: "React Native / Expo" },
  { key: "react", label: "React" },
];

const stacksForLayer = (layer: "all" | OssLayer): OssStack[] | null => {
  if (layer === "frontend") return FRONTEND_STACKS;
  if (layer === "backend") return BACKEND_STACKS;
  return null;
};

const REGISTRY_LABEL: Record<OssRegistry, string> = {
  npm: "npm",
  pypi: "PyPI",
};

const STACK_LABEL: Record<OssStack, string> = {
  angular: "Angular",
  "react-native": "React Native",
  react: "React",
  nodejs: "Node.js",
  django: "Django",
};

const PACKAGES: OssPackage[] = [
  {
    name: "react-native-devpulse",
    version: "0.1.0",
    icon: "fa-heartbeat",
    lead:
      "Zero-native-dependency developer tools for React Native & Expo. Stream network traffic, inspect element trees & layout bounds, view logs and errors, edit storage, monitor FPS, track state stores, and run custom commands from a local dark-mode browser dashboard.",
    badges: ["React Native", "Expo", "Zero native deps", "TypeScript"],
    layer: "frontend",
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
    registry: "npm",
    packageUrl: "https://www.npmjs.com/package/react-native-devpulse",
    githubUrl: "https://github.com/rezasalehidev/DevPulseInspector",
  },
  {
    name: "easy-threejs",
    version: "0.1.0",
    icon: "fa-cube",
    lead:
      "Simple yet full-powered Three.js for React Native, Expo, and React.js. One unified API for 3D scenes and GLTF/GLB models — studio lighting presets, touch & mouse orbit controls, raycast picking, React hooks, and automatic GPU disposal.",
    badges: ["Three.js", "React Native", "Expo", "React.js", "TypeScript"],
    layer: "frontend",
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
    registry: "npm",
    packageUrl: "https://www.npmjs.com/package/easy-threejs",
    githubUrl: "https://github.com/rezasalehidev/easy-threejs",
  },
  {
    name: "rn-security-check",
    version: "0.1.0",
    icon: "fa-shield",
    lead:
      "AST-powered security auditor & auto-fixer for React Native, Expo, Next.js, and React.js. Catch insecure token storage, permissive WebViews, manifest vulnerabilities, exposed public env secrets, cleartext HTTP, and XSS sinks — with a 0–100 Security Score, --fix remediation, and SARIF output for CI.",
    badges: ["React Native", "Expo", "Next.js", "Security", "CLI"],
    layer: "frontend",
    stacks: ["react-native"],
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
    registry: "npm",
    packageUrl: "https://www.npmjs.com/package/rn-security-check",
    githubUrl: "https://github.com/rezasalehidev/rn-security-check",
  },
  {
    name: "ngx-form-zod",
    version: "0.1.0",
    icon: "fa-wpforms",
    lead:
      "Zero-boilerplate, strictly typed Zod schema bridge for Angular Reactive Forms & Signals. Generate typed FormGroup/FormArray trees from Zod schemas, map .refine() cross-field errors onto child controls, track state with Signals, and persist drafts safely in SSR / Zoneless apps.",
    badges: ["Angular", "Zod", "Signals", "Reactive Forms", "SSR"],
    layer: "frontend",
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
    registry: "npm",
    packageUrl: "https://www.npmjs.com/package/ngx-form-zod",
    githubUrl: "https://github.com/rezasalehidev/ngx-form-zod",
  },
  {
    name: "ng-zoneless-check",
    version: "0.1.0",
    icon: "fa-search",
    lead:
      "AST-powered Zoneless & SSR/Hydration readiness auditor for Angular 18+. Detects NgZone dependencies, missing OnPush, SSR browser leaks, unclosed subscriptions, and template anti-patterns — with a 0–100 Readiness Score, --fix migrations, and SARIF output for CI.",
    badges: ["Angular", "Zoneless", "SSR", "Hydration", "CLI"],
    layer: "frontend",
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
    registry: "npm",
    packageUrl: "https://www.npmjs.com/package/ng-zoneless-check",
    githubUrl: "https://github.com/rezasalehidev/ng-zoneless-check",
  },
  {
    name: "ngx-easy-datepicker",
    version: "0.1.0",
    icon: "fa-calendar",
    lead:
      "Zero-boilerplate, Signal-first, Zoneless & SSR-safe Angular Datepicker. Single, range, multi-date, and time picking with built-in Gregorian & Jalali (Shamsi) calendars, presets, dark mode, and Reactive Forms — zero third-party dependencies.",
    badges: ["Angular", "Signals", "Jalali", "Zoneless", "SSR"],
    layer: "frontend",
    stacks: ["angular"],
    features: [
      {
        title: "One Component",
        text: "Single, range, multi-date, dual-month, presets, and time picker in one <ngx-datepicker>.",
        icon: "fa-calendar-check-o",
      },
      {
        title: "Gregorian + Jalali",
        text: "Native Shamsi calendar math, Persian digits, Friday weekends, and automatic RTL.",
        icon: "fa-globe",
      },
      {
        title: "Forms Ready",
        text: "ControlValueAccessor + Validator — works with Reactive Forms, ngModel, and Signals.",
        icon: "fa-wpforms",
      },
      {
        title: "Zoneless & SSR",
        text: "OnPush + Signals, PLATFORM_ID-safe, themeable CSS variables, zero runtime deps.",
        icon: "fa-bolt",
      },
    ],
    installCmd: "npm install ngx-easy-datepicker",
    registry: "npm",
    packageUrl: "https://www.npmjs.com/package/ngx-easy-datepicker",
    githubUrl: "https://github.com/rezasalehidev/ngx-easy-datepicker",
  },
  {
    name: "ngx-easy-timepicker",
    version: "0.1.0",
    icon: "fa-clock-o",
    lead:
      "Zero-boilerplate, Signal-first, Zoneless & SSR-safe Angular Timepicker. Wheel columns, analog clock dial, quick slot grid, time range, custom skins, dark mode, presets, and Reactive Forms — zero third-party dependencies.",
    badges: ["Angular", "Signals", "Timepicker", "Zoneless", "SSR"],
    layer: "frontend",
    stacks: ["angular"],
    features: [
      {
        title: "Multiple UIs",
        text: "Wheel columns, analog dial, and quick slot grid for fast time selection.",
        icon: "fa-clock-o",
      },
      {
        title: "Range & Presets",
        text: "Time range picking plus presets for common slots and schedules.",
        icon: "fa-sliders",
      },
      {
        title: "Forms Ready",
        text: "Reactive Forms / ngModel friendly with Signal-first bindings.",
        icon: "fa-wpforms",
      },
      {
        title: "Zoneless & Theming",
        text: "SSR-safe, dark mode, and custom skins with zero runtime dependencies.",
        icon: "fa-paint-brush",
      },
    ],
    installCmd: "npm install ngx-easy-timepicker",
    registry: "npm",
    packageUrl: "https://www.npmjs.com/package/ngx-easy-timepicker",
    githubUrl: "https://github.com/rezasalehidev/ngx-easy-timepicker",
  },
  {
    name: "ngx-easy-motion",
    version: "0.1.0",
    icon: "fa-film",
    lead:
      "GSAP-style animation engine built for Angular. Tweens (to/from/fromTo), sequenced timelines with Signals, stagger, ScrollTrigger & scrubbing, spring physics, 30+ easings, and standalone directives — Zoneless & SSR-safe with zero dependencies.",
    badges: ["Angular", "Animation", "ScrollTrigger", "Zoneless", "SSR"],
    layer: "frontend",
    stacks: ["angular"],
    features: [
      {
        title: "Tweens & Timelines",
        text: "to/from/fromTo tweens plus sequenced timelines driven by Angular Signals.",
        icon: "fa-play",
      },
      {
        title: "Scroll & Stagger",
        text: "ScrollTrigger, scrubbing, and stagger helpers for scroll-linked motion.",
        icon: "fa-arrows-v",
      },
      {
        title: "Spring & Easings",
        text: "Spring physics and 30+ easings without pulling in a heavy animation library.",
        icon: "fa-magic",
      },
      {
        title: "Directives",
        text: "Standalone directives for declarative motion that stay Zoneless and SSR-safe.",
        icon: "fa-code",
      },
    ],
    installCmd: "npm install ngx-easy-motion",
    registry: "npm",
    packageUrl: "https://www.npmjs.com/package/ngx-easy-motion",
    githubUrl: "https://github.com/rezasalehidev/ngx-easy-motion",
  },
  {
    name: "angular-smart-table-pro",
    version: "0.1.0",
    icon: "fa-table",
    lead:
      "Zero-boilerplate, Signal-first, Zoneless & SSR-safe Angular Smart Table & DataGrid. Server-side pagination, sorting & filtering, column visibility, drag-and-drop column reordering, row selection, Excel/CSV export, virtual scrolling, and responsive mobile cards.",
    badges: ["Angular", "DataGrid", "Virtual Scroll", "Zoneless", "SSR"],
    layer: "frontend",
    stacks: ["angular"],
    features: [
      {
        title: "Server-side Ops",
        text: "Pagination, sorting, and filtering wired for real backend data flows.",
        icon: "fa-server",
      },
      {
        title: "Columns & Selection",
        text: "Column visibility, drag-and-drop reorder, and flexible row selection.",
        icon: "fa-columns",
      },
      {
        title: "Export & Virtualize",
        text: "Excel/CSV export plus virtual scrolling for large datasets.",
        icon: "fa-download",
      },
      {
        title: "Responsive Cards",
        text: "Mobile-friendly card layout while staying Signal-first and Zoneless.",
        icon: "fa-mobile",
      },
    ],
    installCmd: "npm install angular-smart-table-pro",
    registry: "npm",
    packageUrl: "https://www.npmjs.com/package/angular-smart-table-pro",
    githubUrl: "https://github.com/rezasalehidev/angular-smart-table-pro",
  },
  {
    name: "angular-file-upload-pro",
    version: "0.1.0",
    icon: "fa-cloud-upload",
    lead:
      "Zero-dependency, Signal-first, Zoneless & SSR-safe Angular File Upload library. Drag & drop, multiple & chunked upload, pause/resume with checkpoints, live progress/speed/ETA, image preview, validation, queue management, and deep UI customization.",
    badges: ["Angular", "Upload", "Chunked", "Zoneless", "SSR"],
    layer: "frontend",
    stacks: ["angular"],
    features: [
      {
        title: "Drag & Drop Queue",
        text: "Multiple file queue with validation, previews, and customizable UI.",
        icon: "fa-files-o",
      },
      {
        title: "Chunked Upload",
        text: "Chunked transfers with pause/resume checkpoints for large files.",
        icon: "fa-pause",
      },
      {
        title: "Live Progress",
        text: "Progress, speed, and ETA signals for transparent upload feedback.",
        icon: "fa-line-chart",
      },
      {
        title: "Zoneless & SSR",
        text: "Signal-first architecture with zero runtime dependencies.",
        icon: "fa-bolt",
      },
    ],
    installCmd: "npm install angular-file-upload-pro",
    registry: "npm",
    packageUrl: "https://www.npmjs.com/package/angular-file-upload-pro",
    githubUrl: "https://github.com/rezasalehidev/angular-file-upload-pro",
  },
  {
    name: "ng-webgl",
    version: "0.1.0",
    icon: "fa-cube",
    lead:
      "Lightweight WebGL 1 & WebGL 2 framework for TypeScript and Angular. Context lifecycle, shaders, buffers, textures, FBO/MRT, instancing, render passes, and Signal-first canvas helpers — Zone-less and SSR-safe.",
    badges: ["Angular", "WebGL 1/2", "Signals", "Zoneless", "SSR"],
    layer: "frontend",
    stacks: ["angular"],
    features: [
      {
        title: "WebGL 1 & 2 Core",
        text: "Unified renderer with context lost/restored recovery and GPU capability detection.",
        icon: "fa-desktop",
      },
      {
        title: "Shaders & GPU Resources",
        text: "Shader reflection, VAO/instancing, textures, cubemaps, and FBO/MRT pipelines.",
        icon: "fa-magic",
      },
      {
        title: "Render Passes",
        text: "Continuous or on-demand loops, multi-pass pipelines, and performance HUD metrics.",
        icon: "fa-film",
      },
      {
        title: "Angular Signals",
        text: "<ng-webgl-canvas>, directives, and provideNgWebGL — Zone-less and SSR-safe.",
        icon: "fa-bolt",
      },
    ],
    installCmd: "npm install ng-webgl",
    registry: "npm",
    packageUrl: "https://www.npmjs.com/package/ng-webgl",
    githubUrl: "https://github.com/rezasalehidev/ng-webgl",
  },
  {
    name: "node-env-doctor",
    version: "0.1.0",
    icon: "fa-stethoscope",
    lead:
      "Type-safe runtime environment validator + AST-powered .env drift, secret leak, and .env.example sync CLI for Node.js, Next.js, Vite, and TypeScript. Validate env on boot with defineEnv, catch undeclared process.env keys, and sync .env.example automatically.",
    badges: ["Node.js", "TypeScript", "dotenv", "Next.js", "CLI"],
    layer: "backend",
    stacks: ["nodejs"],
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
    registry: "npm",
    packageUrl: "https://www.npmjs.com/package/node-env-doctor",
    githubUrl: "https://github.com/rezasalehidev/env-doctor",
  },
  {
    name: "node-security-check",
    version: "0.1.0",
    icon: "fa-shield",
    lead:
      "AST-powered backend security auditor for Node.js, Express, Fastify, Hono, Koa, and NestJS. Catch SQL injection, SSRF, command injection, path traversal, weak JWT/crypto, insecure CORS, and hardcoded secrets — with a 0–100 Security Score, --fix, and SARIF output.",
    badges: ["Node.js", "Express", "NestJS", "Security", "CLI"],
    layer: "backend",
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
    registry: "npm",
    packageUrl: "https://www.npmjs.com/package/node-security-check",
    githubUrl: "https://github.com/rezasalehidev/node-security-check",
  },
  {
    name: "cron-guard-pro",
    version: "0.1.0",
    icon: "fa-clock-o",
    lead:
      "Zero-dependency cron overlap prevention & distributed lock guard for Node.js. Redis locking with heartbeat renewal, AbortSignal timeouts, retry backoff, execution history, and multi-worker coordination across pods and processes.",
    badges: ["Node.js", "Redis", "Cron", "Distributed Lock", "Zero deps"],
    layer: "backend",
    stacks: ["nodejs"],
    features: [
      {
        title: "Overlap Prevention",
        text: "Skip or queue-latest strategies so concurrent ticks never double-run jobs.",
        icon: "fa-ban",
      },
      {
        title: "Redis Distributed Lock",
        text: "Atomic SET NX + heartbeat renewal for safe multi-pod / multi-worker cron.",
        icon: "fa-lock",
      },
      {
        title: "Timeouts & Retry",
        text: "AbortSignal job timeouts plus fixed/linear/exponential retry with jitter.",
        icon: "fa-refresh",
      },
      {
        title: "Scheduler Agnostic",
        text: "Drop-in wrap() for node-cron, NestJS schedule, BullMQ, or interval helpers.",
        icon: "fa-cogs",
      },
    ],
    installCmd: "npm install cron-guard-pro",
    registry: "npm",
    packageUrl: "https://www.npmjs.com/package/cron-guard-pro",
    githubUrl: "https://github.com/rezasalehidev/cron-guard-pro",
  },
  {
    name: "log-sanitizer-pro",
    version: "0.1.0",
    icon: "fa-eye-slash",
    lead:
      "Zero-dependency log sanitizer for Node.js, Pino, and Winston. Automatically masks passwords, tokens, JWTs, API keys, emails, URL secrets, and Error headers with customizable rules — immutable and circular-safe.",
    badges: ["Node.js", "Pino", "Winston", "Security", "Zero deps"],
    layer: "backend",
    stacks: ["nodejs"],
    features: [
      {
        title: "Secret Redaction",
        text: "Masks passwords, tokens, JWTs, Bearer headers, and vendor API keys inline.",
        icon: "fa-shield",
      },
      {
        title: "Smart Email Mask",
        text: "Turns user@example.com into u***@example.com in objects and free-form strings.",
        icon: "fa-envelope",
      },
      {
        title: "Pino & Winston",
        text: "Drop-in hooks, formatters, and serializers without extra peer-deps bloat.",
        icon: "fa-plug",
      },
      {
        title: "Custom Rules",
        text: "Partial/last4/hash masks, redactPaths, denyKeys/allowKeys, and Error-safe walks.",
        icon: "fa-sliders",
      },
    ],
    installCmd: "npm install log-sanitizer-pro",
    registry: "npm",
    packageUrl: "https://www.npmjs.com/package/log-sanitizer-pro",
    githubUrl: "https://github.com/rezasalehidev/log-sanitizer-pro",
  },
  {
    name: "api-drift-detector",
    version: "0.1.0",
    icon: "fa-exchange",
    lead:
      "Zero-dependency API drift detector for backend and frontend teams. Capture response schemas, detect breaking field removals and type changes, and generate interactive HTML plus CI-ready JSON reports before deploy.",
    badges: ["Node.js", "API", "CI", "Schema Drift", "Zero deps"],
    layer: "backend",
    stacks: ["nodejs"],
    features: [
      {
        title: "Schema Snapshot",
        text: "Infers field types, nested objects/arrays, nullability, and string formats.",
        icon: "fa-camera",
      },
      {
        title: "Breaking Changes",
        text: "Classifies field_removed, type_changed, nullable shifts vs additive warnings.",
        icon: "fa-exclamation-triangle",
      },
      {
        title: "HTML & JSON Reports",
        text: "Searchable HTML dashboard plus structured JSON for CI gates.",
        icon: "fa-file-text-o",
      },
      {
        title: "Offline Diff",
        text: "Compare two payloads/snapshots instantly without a live service.",
        icon: "fa-code-fork",
      },
    ],
    installCmd: "npm install -D api-drift-detector",
    registry: "npm",
    packageUrl: "https://www.npmjs.com/package/api-drift-detector",
    githubUrl: "https://github.com/rezasalehidev/api-drift",
  },
  {
    name: "nestjs-webhooks-pro",
    version: "0.1.0",
    icon: "fa-paper-plane",
    lead:
      "Zero-dependency inbound webhook verification and outbound signed delivery for NestJS (Express & Fastify). Stripe/GitHub/Shopify/HMAC presets, replay and dedupe protection, dual-secret rotation, retry backoff, and per-endpoint circuit breaker.",
    badges: ["NestJS", "Webhooks", "HMAC", "Redis", "Zero deps"],
    layer: "backend",
    stacks: ["nodejs"],
    features: [
      {
        title: "Provider Presets",
        text: "Verify Stripe, GitHub, Shopify, standard, or custom HMAC signatures with timing-safe checks.",
        icon: "fa-check-circle",
      },
      {
        title: "Replay & Dedupe",
        text: "Timestamp tolerance plus Memory or Redis delivery stores so retries never double-process.",
        icon: "fa-ban",
      },
      {
        title: "Secret Rotation",
        text: "Verify against current + previous secrets and dual-sign outbound deliveries during rotation.",
        icon: "fa-key",
      },
      {
        title: "Outbound Delivery",
        text: "Signed dispatch with exponential backoff, jitter retries, and closed/open/half-open circuit breaker.",
        icon: "fa-refresh",
      },
    ],
    installCmd: "npm install nestjs-webhooks-pro",
    registry: "npm",
    packageUrl: "https://www.npmjs.com/package/nestjs-webhooks-pro",
    githubUrl: "https://github.com/rezasalehidev/nestjs-webhooks-pro",
  },
  {
    name: "nestjs-idempotency-pro",
    version: "0.1.0",
    icon: "fa-lock",
    lead:
      "Zero-dependency Idempotency-Key engine for NestJS (Express & Fastify). Canonical SHA-256 payload fingerprinting, in-flight request locking, full response replay, and Memory or Redis stores.",
    badges: ["NestJS", "Idempotency", "Redis", "Payments", "Zero deps"],
    layer: "backend",
    stacks: ["nodejs"],
    features: [
      {
        title: "Stripe-style Keys",
        text: "Require Idempotency-Key, fingerprint canonical payloads, and reject mismatched retries with 422.",
        icon: "fa-key",
      },
      {
        title: "In-flight Locking",
        text: "Reject concurrent duplicates with 409, or wait and replay the first request's response.",
        icon: "fa-hourglass-half",
      },
      {
        title: "Memory & Redis",
        text: "TTL + LRU memory store, or duck-typed Redis (ioredis / node-redis) with atomic Lua locks.",
        icon: "fa-database",
      },
      {
        title: "Route Control",
        text: "Global interceptor, @Idempotent(), @SkipIdempotency(), scope isolation, and runtime stats.",
        icon: "fa-sliders",
      },
    ],
    installCmd: "npm install nestjs-idempotency-pro",
    registry: "npm",
    packageUrl: "https://www.npmjs.com/package/nestjs-idempotency-pro",
    githubUrl: "https://github.com/rezasalehidev/nestjs-idempotency-pro",
  },
  {
    name: "django-security-check",
    version: "0.1.0",
    icon: "fa-shield",
    lead:
      "AST-powered security auditor & auto-fixer for Django and Django REST Framework. Catch raw SQL injection, mark_safe/|safe XSS, @csrf_exempt, DRF AllowAny leaks, insecure settings.py, and hardcoded secrets — with a 0–100 Security Score, --fix remediation, and SARIF output.",
    badges: ["Django", "DRF", "Security", "PyPI", "CLI"],
    layer: "backend",
    stacks: ["django"],
    features: [
      {
        title: "Views & DRF",
        text: "Flags raw SQLi, mark_safe XSS, csrf_exempt, AllowAny, and unsafe pickle/yaml/subprocess.",
        icon: "fa-bug",
      },
      {
        title: "Settings & Secrets",
        text: "Detects DEBUG=True, hardcoded SECRET_KEY, wildcard ALLOWED_HOSTS, and insecure cookies.",
        icon: "fa-lock",
      },
      {
        title: "Templates",
        text: "Catches |safe, autoescape off, and missing noopener on external links.",
        icon: "fa-file-code-o",
      },
      {
        title: "CI / manage.py",
        text: "Score + --fix, optional security_check management command, and SARIF for GitHub.",
        icon: "fa-github",
      },
    ],
    installCmd: "pip install django-security-check",
    registry: "pypi",
    packageUrl: "https://pypi.org/project/django-security-check/",
    githubUrl: "https://github.com/rezasalehidev/django-security-check",
  },
  {
    name: "django-migrate-doctor",
    version: "0.1.0",
    icon: "fa-stethoscope",
    lead:
      "Zero-downtime & AST-powered Django migration linter. Catch table-locking AddField/AlterField, non-concurrent indexes, destructive drops/renames, direct model imports, and merge conflicts — without connecting to a live database.",
    badges: ["Django", "Migrations", "PostgreSQL", "PyPI", "CLI"],
    layer: "backend",
    stacks: ["django"],
    features: [
      {
        title: "Locking Risks",
        text: "Flags non-nullable AddField, AlterField null=False, and blocking indexes/constraints.",
        icon: "fa-ban",
      },
      {
        title: "Zero-Downtime",
        text: "Catches RemoveField/RenameField/DeleteModel that break rolling deploys.",
        icon: "fa-rocket",
      },
      {
        title: "History Hygiene",
        text: "Detects direct model imports, missing reverse_code, and conflicting migration prefixes.",
        icon: "fa-sitemap",
      },
      {
        title: "CI / manage.py",
        text: "Safety Score, SARIF output, and optional safe_migrate management command.",
        icon: "fa-github",
      },
    ],
    installCmd: "pip install django-migrate-doctor",
    registry: "pypi",
    packageUrl: "https://pypi.org/project/django-migrate-doctor/",
    githubUrl: "https://github.com/rezasalehidev/django-safe-migrate",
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
  copyLabel,
  viewRegistryLabel,
  githubLabel,
  docsLabel,
  isRtl,
}: {
  pkg: OssPackage;
  index: number;
  copyLabel: string;
  viewRegistryLabel: string;
  githubLabel: string;
  docsLabel: string;
  isRtl: boolean;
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
          <p className="oss-eyebrow">
            {REGISTRY_LABEL[pkg.registry]} package · v{pkg.version}
          </p>
          <h3 className="oss-title">{pkg.name}</h3>
          <div className="oss-stack-chips" aria-label="Built for">
            {pkg.stacks.map((stackKey) => (
              <span
                key={stackKey}
                className={`oss-stack-chip oss-stack-chip--${stackKey}`}
              >
                {STACK_LABEL[stackKey]}
              </span>
            ))}
          </div>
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
        title={copyLabel}
      >
        <i className="fa fa-clone" aria-hidden="true" />
        {copyLabel}
      </button>
    </div>

    <div className="oss-actions">
      <a
        className="oss-btn oss-btn--primary"
        href={pkg.packageUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <i className="fa fa-cube" aria-hidden="true" />
        {viewRegistryLabel}
      </a>
      <a
        className="oss-btn oss-btn--ghost"
        href={pkg.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <i className="fa fa-github" aria-hidden="true" />
        {githubLabel}
      </a>
      <a
        className="oss-btn oss-btn--ghost"
        href={`${pkg.githubUrl}#readme`}
        target="_blank"
        rel="noopener noreferrer"
      >
        {docsLabel}
        <span aria-hidden="true">{isRtl ? " ←" : " →"}</span>
      </a>
    </div>
  </article>
);

export const OpenSource = (): JSX.Element => {
  const { t, isRtl } = useLocale();
  const [layer, setLayer] = useState<"all" | OssLayer>("all");
  const [stack, setStack] = useState<OssFilter>("all");

  const layerPackages = useMemo(
    () =>
      layer === "all"
        ? PACKAGES
        : PACKAGES.filter((pkg) => pkg.layer === layer),
    [layer]
  );

  const availableStacks = useMemo(() => {
    const allowed = stacksForLayer(layer);
    const present = new Set<OssStack>();
    layerPackages.forEach((pkg) => {
      pkg.stacks.forEach((item) => {
        if (!allowed || allowed.includes(item)) {
          present.add(item);
        }
      });
    });
    return STACK_FILTERS.filter(
      (item) => item.key === "all" || present.has(item.key as OssStack)
    );
  }, [layer, layerPackages]);

  const visiblePackages = useMemo(
    () =>
      stack === "all"
        ? layerPackages
        : layerPackages.filter((pkg) => pkg.stacks.includes(stack)),
    [layerPackages, stack]
  );

  const handleLayerChange = (next: "all" | OssLayer): void => {
    setLayer(next);
    setStack("all");
  };

  return (
    <div id="open-source">
      <div className="container">
        <div className="section-title text-center" data-aos="fade-up">
          <h2>{t("oss.title")}</h2>
          <p>{t("oss.subtitle")}</p>
        </div>

        <div className="oss-filter-groups" data-aos="fade-up" data-aos-delay="80">
          <div
            className="oss-filters oss-filters--layer"
            role="tablist"
            aria-label="Filter by frontend or backend"
          >
            {LAYER_FILTERS.map((item) => (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={layer === item.key}
                className={`oss-filter oss-filter--layer${
                  layer === item.key ? " is-active" : ""
                }`}
                onClick={() => handleLayerChange(item.key)}
              >
                {t(item.labelKey)}
              </button>
            ))}
          </div>

          <div
            className="oss-filters oss-filters--stack"
            role="tablist"
            aria-label="Filter by stack"
          >
            {availableStacks.map((item) => (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={stack === item.key}
                className={`oss-filter${stack === item.key ? " is-active" : ""}`}
                onClick={() => setStack(item.key)}
              >
                {item.labelKey ? t(item.labelKey) : item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="oss-list">
          {visiblePackages.map((pkg, index) => (
            <PackageCard
              key={pkg.name}
              pkg={pkg}
              index={index}
              copyLabel={t("oss.copy")}
              viewRegistryLabel={
                pkg.registry === "pypi" ? t("oss.viewPypi") : t("oss.viewNpm")
              }
              githubLabel={t("oss.github")}
              docsLabel={t("oss.docs")}
              isRtl={isRtl}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
