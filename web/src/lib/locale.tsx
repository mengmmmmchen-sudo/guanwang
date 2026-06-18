"use client";

import { createContext, useContext, useEffect, type ReactNode } from "react";
import { localeHtmlLang, type Locale } from "@/lib/i18n";

const LocaleContext = createContext<Locale>("zh");

export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  useEffect(() => {
    document.documentElement.lang = localeHtmlLang(locale);
  }, [locale]);

  return (
    <LocaleContext.Provider value={locale}>
      <div className="contents" data-locale={locale}>
        {children}
      </div>
    </LocaleContext.Provider>
  );
}

export function useLocale(): Locale {
  return useContext(LocaleContext);
}
