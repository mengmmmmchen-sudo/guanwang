import zhData from "@/data/homepage.json";
import enData from "@/data/homepage.en.json";
import type { Locale } from "@/lib/i18n";

const copies = {
  zh: zhData,
  en: enData as typeof zhData,
} as const;

export type Copy = (typeof copies)["zh"];
export type TextSegment = { text: string; emphasis?: boolean };

export function getCopy(locale: Locale = "zh"): Copy {
  return copies[locale];
}

export function getGlobalCopy(locale: Locale = "zh") {
  return getCopy(locale).global;
}

export function getSections(locale: Locale = "zh") {
  return getCopy(locale).sections;
}

export function getUi(locale: Locale = "zh") {
  return getCopy(locale).ui;
}

export function getPages(locale: Locale = "zh") {
  return getCopy(locale).pages;
}

/** @deprecated 使用 getCopy(locale) */
export const copy = zhData;
/** @deprecated 使用 getGlobalCopy(locale) */
export const globalCopy = zhData.global;
/** @deprecated 使用 getSections(locale) */
export const sections = zhData.sections;
