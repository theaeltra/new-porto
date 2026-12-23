export const FEATURED_PROJECT_SLUGS = [
  "saku-sultan",
  "surat-cloud",
  "orchestrated-rag",
] as const;

export type FeaturedProjectSlug = (typeof FEATURED_PROJECT_SLUGS)[number];

export interface FeaturedProjectMeta {
  slug: FeaturedProjectSlug;
  index: string;
  /**
   * Deskripsi, peran, organisasi, periode, pendekatan, dan komponen
   * dilokalkan melalui `messages/*.json` pada `featured.items.<slug>`.
   */
  accent: boolean;
}

export const featuredProjects: FeaturedProjectMeta[] = [
  { slug: "saku-sultan", index: "01", accent: true },
  { slug: "surat-cloud", index: "02", accent: false },
  { slug: "orchestrated-rag", index: "03", accent: false },
];

export interface RepoOverride {
  category: "open-source" | "documentation" | "interface";
  tags: string[];
}

/**
 * Override metadata repositori GitHub berdasarkan nama repo.
 * Deskripsi terlokalisasi 4 bahasa berada di `messages/*.json`
 * pada `repos.overrides.<nama-repo>.description`.
 */
export const repoOverrides: Record<string, RepoOverride> = {
  "Zetilace-Gallery": {
    category: "interface",
    tags: ["Slint", "Gallery", "UI"],
  },
  "Zetilace-Sieve": {
    category: "open-source",
    tags: ["Monorepo", "npm", "Node.js"],
  },
  "ZetilaceSieve-Documentation": {
    category: "documentation",
    tags: ["Documentation", "TypeScript"],
  },
};

export function isFeaturedProjectSlug(value: string): value is FeaturedProjectSlug {
  return (FEATURED_PROJECT_SLUGS as readonly string[]).includes(value);
}
