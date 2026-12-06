"use client";

import { createContext, useContext, useEffect } from "react";

import { UI, isRtl, type Locale } from "@/lib/i18n";

const LocaleContext = createContext<Locale>("en");

/**
 * Wraps every public page. Sets `lang`/`dir` on its own element (so the page is
 * laid out right-to-left from the first paint) and mirrors them onto <html>
 * once hydrated, for the browser chrome, scrollbars and dialogs.
 */
export function LocaleProvider({ lang, children }: { lang: Locale; children: React.ReactNode }) {
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = isRtl(lang) ? "rtl" : "ltr";
    return () => {
      root.lang = "en";
      root.dir = "ltr";
    };
  }, [lang]);

  return (
    <LocaleContext.Provider value={lang}>
      <div lang={lang} dir={isRtl(lang) ? "rtl" : "ltr"} className="flex flex-1 flex-col">
        {children}
      </div>
    </LocaleContext.Provider>
  );
}

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

export function useUi() {
  return UI[useContext(LocaleContext)];
}
