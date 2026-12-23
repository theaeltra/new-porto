import type { AppLocale } from "@/i18n/routing";

export const HTML_LANG: Record<AppLocale, string> = {
  id: "id",
  en: "en",
  zh: "zh-CN",
  ja: "ja",
};

export const INTL_LOCALE: Record<AppLocale, string> = {
  id: "id-ID",
  en: "en-US",
  zh: "zh-CN",
  ja: "ja-JP",
};

export const OG_LOCALE: Record<AppLocale, string> = {
  id: "id_ID",
  en: "en_US",
  zh: "zh_CN",
  ja: "ja_JP",
};

export function toHtmlLang(locale: AppLocale): string {
  return HTML_LANG[locale];
}

export function toIntlLocale(locale: AppLocale): string {
  return INTL_LOCALE[locale];
}

export function isCjkLocale(locale: AppLocale): boolean {
  return locale === "zh" || locale === "ja";
}
