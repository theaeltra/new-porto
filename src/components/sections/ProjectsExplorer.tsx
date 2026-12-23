"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocale, useMessages, useTranslations } from "next-intl";
import { type AppLocale } from "@/i18n/routing";
import { toIntlLocale } from "@/lib/locale";
import type { GitHubData } from "@/lib/github";
import { repoOverrides } from "@/data/featured-projects";
import { profile } from "@/data/profile";
import { cn, safeExternalUrl } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { DURATION, EDITORIAL_EASE } from "@/components/motion/constants";
import { CARD_CLASS, MONO_LABEL_CLASS, SECONDARY_BUTTON_CLASS } from "@/lib/ui";
import {
  AlertCircle,
  ArrowUpRight,
  Clock,
  GitFork,
  Search,
  Star,
} from "lucide-react";
import { GitHubIcon } from "@/components/icons/BrandIcons";

interface OverrideMessages {
  repos?: {
    overrides?: Record<string, { description?: string }>;
  };
}

type SortOption = "updated" | "stars";

const PAGE_SIZE = 9;

export function ProjectsExplorer({ data }: { data: GitHubData }) {
  const t = useTranslations("repos");
  const locale = useLocale() as AppLocale;
  const intlLocale = toIntlLocale(locale);
  const messages = useMessages() as unknown as OverrideMessages;

  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState<string>("all");
  const [sort, setSort] = useState<SortOption>("updated");
  const [showForks, setShowForks] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const numberFormatter = useMemo(() => new Intl.NumberFormat(intlLocale), [intlLocale]);
  const dateFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat(intlLocale, {
        year: "numeric",
        month: "short",
      }),
    [intlLocale],
  );

  const languageStats = useMemo(() => {
    const counts = new Map<string, number>();
    for (const repo of data.repos) {
      if (!repo.language) continue;
      counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
    }
    return Array.from(counts.entries()).sort(
      (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]),
    );
  }, [data.repos]);

  const dominantLanguage = languageStats[0]?.[0] ?? null;

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    const list = data.repos.filter((repo) => {
      if (!showForks && (repo.fork || repo.archived)) return false;
      if (language !== "all" && repo.language !== language) return false;
      if (query.length === 0) return true;
      const overrideDescription =
        messages.repos?.overrides?.[repo.name]?.description ?? "";
      const haystack = [
        repo.name,
        repo.description ?? "",
        overrideDescription,
        ...repo.topics,
        ...(repoOverrides[repo.name]?.tags ?? []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });

    return [...list].sort((a, b) => {
      if (sort === "stars") {
        return (
          b.stargazers_count - a.stargazers_count ||
          Date.parse(b.pushed_at) - Date.parse(a.pushed_at)
        );
      }
      return Date.parse(b.pushed_at) - Date.parse(a.pushed_at);
    });
  }, [data.repos, language, messages, search, showForks, sort]);

  const visible = filtered.slice(0, visibleCount);
  const remaining = filtered.length - visible.length;
  const githubProfileUrl = safeExternalUrl(data.profile?.html_url) ?? profile.githubUrl;

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return dateFormatter.format(date);
  };

  const resetFilters = () => {
    setSearch("");
    setLanguage("all");
    setSort("updated");
    setShowForks(false);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div>
      {!data.ok || data.source === "fallback" ? (
        <div
          role="status"
          className="flex flex-col gap-3 rounded-md border border-accent/50 bg-surface p-4 text-sm sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="flex items-start gap-2 leading-relaxed text-muted">
            <AlertCircle
              className="mt-0.5 size-4 shrink-0 text-accent-text"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            {t("fallbackNotice")}
          </p>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-medium text-ink underline decoration-hairline underline-offset-4 transition-colors hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
          >
            {t("fallbackLink")}
            <ArrowUpRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      ) : null}

      {data.profile ? (
        <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-5 rounded-md border border-hairline bg-surface p-5">
          <a
            href={githubProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-sm font-medium text-ink underline-offset-4 transition-colors hover:text-accent-text hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
          >
            <GitHubIcon
              className="size-4 shrink-0"
              style={{ color: "var(--brand-github)" }}
            />
            @{data.profile.login}
            <ArrowUpRight
              className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </a>

          <dl className="flex flex-wrap items-end gap-x-8 gap-y-4">
            <div>
              <dt className={MONO_LABEL_CLASS}>{t("profileRepos")}</dt>
              <dd className="mt-1 font-serif text-2xl leading-none tabular-nums text-ink">
                {numberFormatter.format(data.profile.public_repos)}
              </dd>
            </div>
            <div>
              <dt className={MONO_LABEL_CLASS}>{t("profileFollowers")}</dt>
              <dd className="mt-1 font-serif text-2xl leading-none tabular-nums text-ink">
                {numberFormatter.format(data.profile.followers)}
              </dd>
            </div>
            <div>
              <dt className={MONO_LABEL_CLASS}>{t("profileDominant")}</dt>
              <dd className="mt-1.5 text-sm text-ink">
                {dominantLanguage ?? t("profileNone")}
              </dd>
            </div>
          </dl>
        </div>
      ) : null}

      <div className="mt-6 space-y-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative min-w-0 flex-1">
            <label htmlFor="repo-search" className="sr-only">
              {t("searchLabel")}
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <input
              id="repo-search"
              type="search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder={t("searchPlaceholder")}
              className="h-10 w-full rounded-md border border-hairline bg-surface pl-9 pr-3 text-sm text-ink outline-none transition-colors duration-200 placeholder:text-muted focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div>
              <label htmlFor="repo-sort" className="sr-only">
                {t("sortLabel")}
              </label>
              <select
                id="repo-sort"
                value={sort}
                onChange={(event) => {
                  setSort(event.target.value as SortOption);
                  setVisibleCount(PAGE_SIZE);
                }}
                className="h-10 rounded-md border border-hairline bg-surface px-3 text-sm text-ink outline-none transition-colors duration-200 focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
              >
                <option value="updated">{t("sortUpdated")}</option>
                <option value="stars">{t("sortStars")}</option>
              </select>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={showForks}
              onClick={() => {
                setShowForks((value) => !value);
                setVisibleCount(PAGE_SIZE);
              }}
              className={cn(
                "inline-flex h-10 items-center gap-2 rounded-md border px-3 text-[13px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]",
                showForks
                  ? "border-accent bg-surface text-ink"
                  : "border-hairline bg-transparent text-muted hover:text-ink",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "inline-flex h-4 w-7 shrink-0 items-center rounded-full border transition-colors duration-200",
                  showForks ? "border-accent bg-accent/20" : "border-hairline bg-surface",
                )}
              >
                <span
                  className={cn(
                    "size-2.5 rounded-full transition-transform duration-200",
                    showForks
                      ? "translate-x-3.5 bg-accent"
                      : "translate-x-0.5 bg-muted",
                  )}
                />
              </span>
              {showForks ? t("hideForks") : t("showForks")}
            </button>
          </div>
        </div>

        <div
          role="group"
          aria-label={t("allLanguages")}
          className="flex flex-wrap gap-1.5"
        >
          <button
            type="button"
            aria-pressed={language === "all"}
            onClick={() => {
              setLanguage("all");
              setVisibleCount(PAGE_SIZE);
            }}
            className={cn(
              "relative isolate inline-flex items-center gap-2 rounded-sm border px-2.5 py-1.5 font-mono text-[11px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]",
              language === "all"
                ? "border-accent text-ink"
                : "border-hairline bg-surface text-muted hover:text-ink",
            )}
          >
            {language === "all" ? (
              <motion.span
                layoutId="repo-lang-pill"
                className="absolute inset-0 rounded-sm bg-accent/10"
                transition={{ duration: DURATION.state, ease: EDITORIAL_EASE }}
              />
            ) : null}
            <span className="relative z-10">{t("allLanguages")}</span>
            <span className="relative z-10 tabular-nums text-muted">
              {numberFormatter.format(data.repos.length)}
            </span>
          </button>

          {languageStats.map(([lang, count]) => {
            const active = language === lang;
            return (
              <button
                key={lang}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setLanguage(lang);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={cn(
                  "relative isolate inline-flex items-center gap-2 rounded-sm border px-2.5 py-1.5 font-mono text-[11px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]",
                  active
                    ? "border-accent text-ink"
                    : "border-hairline bg-surface text-muted hover:text-ink",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="repo-lang-pill"
                    className="absolute inset-0 rounded-sm bg-accent/10"
                    transition={{ duration: DURATION.state, ease: EDITORIAL_EASE }}
                  />
                ) : null}
                <span className="relative z-10">{lang}</span>
                <span className="relative z-10 tabular-nums text-muted">
                  {numberFormatter.format(count)}
                </span>
              </button>
            );
          })}
        </div>

        <p className="font-mono text-[11px] tabular-nums text-muted">
          {t("showing", {
            shown: numberFormatter.format(visible.length),
            total: numberFormatter.format(filtered.length),
          })}
        </p>
      </div>

      {visible.length === 0 ? (
        <div className="mt-5 flex flex-col items-center gap-4 rounded-md border border-dashed border-hairline px-6 py-10 text-center">
          <p className="text-sm text-muted">{t("empty")}</p>
          <button type="button" onClick={resetFilters} className={SECONDARY_BUTTON_CLASS}>
            {t("clearFilters")}
          </button>
        </div>
      ) : (
        <motion.ul layout className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((repo) => {
              const overrideDescription =
                messages.repos?.overrides?.[repo.name]?.description;
              const description = overrideDescription ?? repo.description;
              const tags = Array.from(
                new Set([...(repoOverrides[repo.name]?.tags ?? []), ...repo.topics]),
              ).slice(0, 4);
              const repoUrl = safeExternalUrl(repo.html_url);
              const homepageUrl = safeExternalUrl(repo.homepage);

              return (
                <motion.li
                  key={repo.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: DURATION.state, ease: EDITORIAL_EASE }}
                  className="h-full min-w-0"
                >
                  <article
                    className={cn(
                      CARD_CLASS,
                      "flex h-full min-w-0 flex-col p-5 hover:border-accent hover:bg-surface-elevated",
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="min-w-0 break-words font-mono text-[13px] font-medium leading-snug text-ink">
                        {repoUrl ? (
                          <a
                            href={repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex min-w-0 items-start gap-1.5 underline-offset-4 transition-colors duration-200 hover:text-accent-text hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                          >
                            <span className="min-w-0 break-words">{repo.name}</span>
                            <ArrowUpRight
                              className="mt-0.5 size-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              strokeWidth={1.5}
                              aria-hidden="true"
                            />
                          </a>
                        ) : (
                          repo.name
                        )}
                      </h3>
                    </div>

                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted">
                      {description ?? t("noDescription")}
                    </p>

                    {tags.length > 0 ? (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {tags.map((tag) => (
                          <Badge key={tag}>{tag}</Badge>
                        ))}
                      </div>
                    ) : null}

                    <div className="mt-auto pt-5">
                      {homepageUrl ? (
                        <a
                          href={homepageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mb-3 inline-flex items-center gap-1.5 font-mono text-[11px] text-muted underline-offset-4 transition-colors duration-200 hover:text-accent-text hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                        >
                          {t("visitSite")}
                          <ArrowUpRight className="size-3" strokeWidth={1.5} aria-hidden="true" />
                        </a>
                      ) : null}

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-hairline pt-3.5 font-mono text-[11px] tabular-nums text-muted">
                        <span className="inline-flex items-center gap-1.5">
                          <span
                            aria-hidden="true"
                            className="size-1.5 rounded-full bg-accent"
                          />
                          {repo.language ?? t("profileNone")}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Star className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                          {numberFormatter.format(repo.stargazers_count)}
                          <span className="sr-only">{t("starsLabel")}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <GitFork className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                          {numberFormatter.format(repo.forks_count)}
                          <span className="sr-only">{t("forksLabel")}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                          <span className="sr-only">{t("updatedLabel")}</span>
                          <time dateTime={repo.pushed_at}>{formatDate(repo.pushed_at)}</time>
                        </span>
                      </div>
                    </div>
                  </article>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      )}

      {remaining > 0 ? (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
            className={SECONDARY_BUTTON_CLASS}
          >
            {t("showMore", { count: numberFormatter.format(remaining) })}
          </button>
        </div>
      ) : null}
    </div>
  );
}
