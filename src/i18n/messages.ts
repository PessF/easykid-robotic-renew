import english from "./en.json";
import thai from "./th.json";

export type Locale = "th" | "en";
export const languageCookie = "easykids-language";

const messages: Record<Locale, Record<string, string>> = { en: english, th: thai };

export function translate(locale: Locale, value: string): string;
export function translate(locale: Locale, value: string | undefined): string | undefined;
export function translate(locale: Locale, value: string | undefined) {
  if (!value) return value;
  const key = value.trim().replace(/\s+/g, " ");
  const dictionary = messages[locale];
  return Object.hasOwn(dictionary, key) ? dictionary[key] : value;
}
