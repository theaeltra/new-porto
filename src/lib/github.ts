import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import fallbackData from "@/data/github-fallback.json";
import { profile as profileConfig, siteConstants } from "@/data/profile";
import { safeExternalUrl } from "@/lib/utils";

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  archived: boolean;
  pushed_at: string;
}

export interface GitHubProfile {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
}

export interface GitHubData {
  ok: boolean;
  source: "live" | "fallback";
  profile: GitHubProfile | null;
  repos: GitHubRepo[];
  capturedAt: string | null;
}

interface GitHubSnapshot {
  profile: GitHubProfile;
  repos: GitHubRepo[];
  capturedAt: string;
}

const fallback = fallbackData as unknown as GitHubSnapshot;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function toStringOrNull(value: unknown): string | null {
  return typeof value === "string" && value.length > 0 ? value : null;
}

function toNumber(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

function parseRepo(value: unknown): GitHubRepo | null {
  if (!isRecord(value)) return null;
  const htmlUrl = safeExternalUrl(toStringOrNull(value.html_url));
  const name = toStringOrNull(value.name);
  if (!htmlUrl || !name) return null;

  const topics = Array.isArray(value.topics)
    ? value.topics.filter((topic): topic is string => typeof topic === "string")
    : [];

  const pushedAt = toStringOrNull(value.pushed_at) ?? new Date(0).toISOString();

  return {
    id: toNumber(value.id),
    name,
    description: toStringOrNull(value.description),
    html_url: htmlUrl,
    homepage: safeExternalUrl(toStringOrNull(value.homepage)),
    language: toStringOrNull(value.language),
    topics,
    stargazers_count: toNumber(value.stargazers_count),
    forks_count: toNumber(value.forks_count),
    fork: value.fork === true,
    archived: value.archived === true,
    pushed_at: pushedAt,
  };
}

function parseProfile(value: unknown): GitHubProfile | null {
  if (!isRecord(value)) return null;
  const htmlUrl = safeExternalUrl(toStringOrNull(value.html_url));
  const avatarUrl = safeExternalUrl(toStringOrNull(value.avatar_url));
  const login = toStringOrNull(value.login);
  if (!htmlUrl || !avatarUrl || !login) return null;

  return {
    login,
    name: toStringOrNull(value.name),
    avatar_url: avatarUrl,
    html_url: htmlUrl,
    public_repos: toNumber(value.public_repos),
    followers: toNumber(value.followers),
  };
}

function fallbackDataWithFlag(): GitHubData {
  return {
    ok: false,
    source: "fallback",
    profile: fallback.profile,
    repos: fallback.repos,
    capturedAt: fallback.capturedAt,
  };
}

async function loadGitHubData(): Promise<GitHubData> {
  "use cache";
  // Setara dengan ISR `revalidate: 3600` (1 jam) di era Cache Components.
  cacheLife("hours");
  cacheTag("github");

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "dhia-dhaifullah-portfolio",
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const githubApiBase = siteConstants.githubApiBase;
  const githubUsername = profileConfig.githubUsername;

  try {
    const [profileRes, reposRes] = await Promise.all([
      fetch(`${githubApiBase}/users/${githubUsername}`, {
        headers,
        signal: AbortSignal.timeout(8000),
      }),
      fetch(`${githubApiBase}/users/${githubUsername}/repos?per_page=100&sort=updated`, {
        headers,
        signal: AbortSignal.timeout(8000),
      }),
    ]);

    if (!profileRes.ok || !reposRes.ok) {
      return fallbackDataWithFlag();
    }

    const rawProfile: unknown = await profileRes.json();
    const rawRepos: unknown = await reposRes.json();
    const profile = parseProfile(rawProfile);
    if (!profile || !Array.isArray(rawRepos)) {
      return fallbackDataWithFlag();
    }

    const repos = rawRepos
      .map(parseRepo)
      .filter((repo): repo is GitHubRepo => repo !== null)
      .sort((a, b) => Date.parse(b.pushed_at) - Date.parse(a.pushed_at));

    return {
      ok: true,
      source: "live",
      profile,
      repos,
      capturedAt: null,
    };
  } catch {
    return fallbackDataWithFlag();
  }
}

export async function getGitHubData(): Promise<GitHubData> {
  return loadGitHubData();
}
