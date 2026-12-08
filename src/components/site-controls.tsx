import React from "react";
import { useLocale } from "../context/locale-context";
import { useTheme } from "../context/theme-context";

interface SiteControlsProps {
  className?: string;
}

export const SiteControls = ({
  className = "",
}: SiteControlsProps): JSX.Element => {
  const { locale, setLocale, t } = useLocale();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`site-controls ${className}`.trim()}>
      <div className="site-control-group" role="group" aria-label="Language">
        <button
          type="button"
          className={`site-control-btn${locale === "en" ? " is-active" : ""}`}
          onClick={() => setLocale("en")}
          aria-pressed={locale === "en"}
        >
          {t("lang.en")}
        </button>
        <button
          type="button"
          className={`site-control-btn${locale === "fa" ? " is-active" : ""}`}
          onClick={() => setLocale("fa")}
          aria-pressed={locale === "fa"}
        >
          {t("lang.fa")}
        </button>
      </div>
      <button
        type="button"
        className="site-theme-btn"
        onClick={toggleTheme}
        aria-label={theme === "light" ? t("theme.dark") : t("theme.light")}
        title={theme === "light" ? t("theme.dark") : t("theme.light")}
      >
        <i
          className={`fa ${theme === "light" ? "fa-moon-o" : "fa-sun-o"}`}
          aria-hidden="true"
        />
      </button>
    </div>
  );
};
