import React from "react";

const FEATURES = [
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
];

const NPM_URL = "https://www.npmjs.com/package/react-native-devpulse";
const GITHUB_URL = "https://github.com/rezasalehidev/DevPulseInspector";
const INSTALL_CMD = "npm install -D react-native-devpulse";

export const OpenSource = (): JSX.Element => {
  return (
    <div id="open-source">
      <div className="container">
        <div className="section-title text-center" data-aos="fade-up">
          <h2>Open Source</h2>
          <p>
            Packages I publish for the React Native community — free, MIT-licensed,
            and built for real day-to-day debugging.
          </p>
        </div>

        <article className="oss-card" data-aos="fade-up" data-aos-delay="100">
          <div className="oss-card-top">
            <div className="oss-brand">
              <span className="oss-brand-mark" aria-hidden="true">
                <i className="fa fa-heartbeat" />
              </span>
              <div>
                <p className="oss-eyebrow">npm package · v0.1.0</p>
                <h3 className="oss-title">react-native-devpulse</h3>
              </div>
            </div>
            <div className="oss-badges">
              <span className="oss-badge">React Native</span>
              <span className="oss-badge">Expo</span>
              <span className="oss-badge">Zero native deps</span>
              <span className="oss-badge">TypeScript</span>
            </div>
          </div>

          <p className="oss-lead">
            Zero-native-dependency developer tools for React Native &amp; Expo.
            Stream network traffic, inspect element trees &amp; layout bounds, view
            logs and errors, edit storage, monitor FPS, track state stores, and run
            custom commands from a local dark-mode browser dashboard.
          </p>

          <ul className="oss-features">
            {FEATURES.map((feature) => (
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

          <div className="oss-install" data-aos="fade-up" data-aos-delay="160">
            <code>{INSTALL_CMD}</code>
            <button
              type="button"
              className="oss-copy"
              onClick={() => {
                if (navigator.clipboard?.writeText) {
                  void navigator.clipboard.writeText(INSTALL_CMD);
                }
              }}
              title="Copy install command"
            >
              <i className="fa fa-clone" aria-hidden="true" />
              Copy
            </button>
          </div>

          <div className="oss-actions">
            <a
              className="oss-btn oss-btn--primary"
              href={NPM_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa fa-cube" aria-hidden="true" />
              View on npm
            </a>
            <a
              className="oss-btn oss-btn--ghost"
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa fa-github" aria-hidden="true" />
              GitHub
            </a>
            <a
              className="oss-btn oss-btn--ghost"
              href={`${GITHUB_URL}#readme`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Docs
              <span aria-hidden="true"> →</span>
            </a>
          </div>
        </article>
      </div>
    </div>
  );
};
