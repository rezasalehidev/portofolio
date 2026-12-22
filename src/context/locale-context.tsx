import React, { useCallback, useEffect, useMemo, useState } from "react";
import { UI_STRINGS, type UiKey } from "../i18n/ui";

export type LocaleCode = "en" | "fa";

interface LocaleContextValue {
  locale: LocaleCode;
  setLocale: (locale: LocaleCode) => void;
  toggleLocale: () => void;
  t: (key: UiKey) => string;
  dir: "ltr" | "rtl";
  isRtl: boolean;
}

const STORAGE_KEY = "portfolio-locale-v2";

const LocaleContext = React.createContext<LocaleContextValue | undefined>(
  undefined
);

const getPreferredLocale = (): LocaleCode => {
  if (typeof window === "undefined") {
    return "en";
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "fa") {
      return stored;
    }
  } catch {
    // ignore storage failures
  }

  return "en";
};

const applyLocale = (locale: LocaleCode): void => {
  const root = document.documentElement;
  root.lang = locale;
  root.dir = locale === "fa" ? "rtl" : "ltr";
  root.classList.toggle("locale-fa", locale === "fa");
};

export const LocaleProvider = ({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element => {
  const [locale, setLocaleState] = useState<LocaleCode>(() =>
    getPreferredLocale()
  );

  useEffect(() => {
    applyLocale(locale);
    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      // ignore storage failures
    }
  }, [locale]);

  const setLocale = useCallback((next: LocaleCode): void => {
    setLocaleState(next);
  }, []);

  const toggleLocale = useCallback((): void => {
    setLocaleState((previous) => (previous === "en" ? "fa" : "en"));
  }, []);

  const t = useCallback(
    (key: UiKey): string => UI_STRINGS[locale][key] ?? UI_STRINGS.en[key] ?? key,
    [locale]
  );

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      toggleLocale,
      t,
      dir: locale === "fa" ? ("rtl" as const) : ("ltr" as const),
      isRtl: locale === "fa",
    }),
    [locale, setLocale, toggleLocale, t]
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
};

export const useLocale = (): LocaleContextValue => {
  const context = React.useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale must be used within LocaleProvider");
  }
  return context;
};
