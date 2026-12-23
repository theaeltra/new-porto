import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { FEATURED_PROJECT_SLUGS } from "@/data/featured-projects";
import { absoluteUrl, languageAlternates } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    ...FEATURED_PROJECT_SLUGS.map((slug) => `/projects/${slug}`),
  ];
  const entries: MetadataRoute.Sitemap = [];

  for (const path of paths) {
    const languages = languageAlternates(path);
    for (const locale of routing.locales) {
      entries.push({
        url: absoluteUrl(locale, path),
        changeFrequency: path === "/" ? "monthly" : "yearly",
        priority: path === "/" ? (locale === routing.defaultLocale ? 1 : 0.9) : 0.7,
        alternates: { languages },
      });
    }
  }

  return entries;
}
