import { routing, type AppLocale } from "@/i18n/routing";
import { OG_LOCALE, toIntlLocale } from "@/lib/locale";
import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/+$/, "");

export function localizedPath(locale: AppLocale, path = "/"): string {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  if (locale === routing.defaultLocale) {
    return clean || "/";
  }
  return `/${locale}${clean}`;
}

export function absoluteUrl(locale: AppLocale, path = "/"): string {
  return `${SITE_URL}${localizedPath(locale, path)}`;
}

export function languageAlternates(path = "/"): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of routing.locales) {
    const key = locale === "zh" ? "zh-CN" : locale;
    languages[key] = absoluteUrl(locale, path);
  }
  languages["x-default"] = absoluteUrl(routing.defaultLocale, path);
  return languages;
}

export function buildPageMetadata(options: {
  locale: AppLocale;
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  type?: "website" | "article";
}): Metadata {
  const { locale, title, description, path, absoluteTitle = false, type = "website" } = options;
  const url = absoluteUrl(locale, path);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      languages: languageAlternates(path),
    },
    openGraph: {
      type,
      siteName: "Dhia Dhaifullah",
      title,
      description,
      url,
      locale: OG_LOCALE[locale],
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export function formatIntl(locale: AppLocale): string {
  return toIntlLocale(locale);
}
