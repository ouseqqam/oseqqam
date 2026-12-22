import { ar } from "./ar";
import { en } from "./en";
import { fr } from "./fr";
import type { Content, Locale } from "./types";

export * from "./types";

const content: Record<Locale, Content> = { en, fr, ar };

export const getContent = (locale: Locale): Content => content[locale];

export const directionOf = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");

export const localeNames: Record<Locale, string> = {
  en: "English",
  fr: "Français",
  ar: "العربية",
};
