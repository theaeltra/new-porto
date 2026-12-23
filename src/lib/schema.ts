import { profile } from "@/data/profile";
import { absoluteUrl } from "@/lib/site";
import { safeExternalUrl } from "@/lib/utils";
import type { AppLocale } from "@/i18n/routing";

export function buildPersonJsonLd(locale: AppLocale, jobTitle: string) {
  const sameAs: string[] = [profile.githubUrl];
  const linkedin = safeExternalUrl(profile.linkedinUrl);
  if (linkedin) sameAs.push(linkedin);

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: absoluteUrl(locale, "/"),
    email: `mailto:${profile.email}`,
    jobTitle,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Makassar",
      addressRegion: "South Sulawesi",
      addressCountry: "ID",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Universitas Muhammadiyah Makassar",
    },
    sameAs,
  };
}
