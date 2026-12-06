"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { languageCookie, translate, type Locale } from "@/src/i18n/messages";

const LanguageContext = createContext<Locale>("th");

export function useLanguage() {
  const locale = useContext(LanguageContext);
  function t(value: string): string;
  function t(value: string | undefined): string | undefined;
  function t(value: string | undefined) {
    return translate(locale, value);
  }
  return { locale, t };
}

export function LanguageProvider({ initialLocale, children }: { initialLocale: Locale; children: ReactNode }) {
  const [locale, setLocale] = useState(initialLocale);
  const router = useRouter();

  function selectLanguage(next: Locale) {
    if (next === locale) return;
    document.cookie = `${languageCookie}=${next}; Path=/; Max-Age=31536000; SameSite=Lax`;
    document.documentElement.lang = next;
    setLocale(next);
    router.refresh();
  }

  return (
    <LanguageContext.Provider value={locale}>
      {children}
      <div role="group" aria-label={locale === "th" ? "เลือกภาษา" : "Choose language"}
        className="fixed right-4 bottom-4 z-[60] flex items-center rounded-xl border border-slate-200 bg-white p-1 text-fluid-body font-bold text-slate-800 shadow-md">
        {(["th", "en"] as const).map(language => (
          <button key={language} type="button" lang={language} aria-label={language === "th" ? "ภาษาไทย" : "English"}
            aria-pressed={language === locale} onClick={() => selectLanguage(language)}
            className="min-h-11 min-w-11 rounded-lg px-2 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-blue-600 aria-pressed:bg-slate-800 aria-pressed:text-white">
            {language === "th" ? "ไทย" : "EN"}
          </button>
        ))}
      </div>
    </LanguageContext.Provider>
  );
}
