import { siteConfig } from "@/constants/site";
import type {
  ContributionDay,
  GitHubData,
  GitHubProfile,
  GitHubRepo,
} from "@/types";

const PLACEHOLDER = "your-username";

/** Extracts the GitHub handle from a profile URL, or null if unusable. */
export function parseGitHubUsername(url: string): string | null {
  try {
    const { hostname, pathname } = new URL(url);
    if (!hostname.includes("github.com")) return null;
    const handle = pathname.split("/").filter(Boolean)[0];
    if (!handle || handle === PLACEHOLDER) return null;
    return handle;
  } catch {
    return null;
  }
}

interface RawUser {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
}

interface RawRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  topics?: string[];
  fork: boolean;
  archived: boolean;
}

interface RawContributions {
  total: Record<string, number>;
  contributions: { date: string; count: number; level: number }[];
}

function authHeaders(): Record<string, string> {
  const token = process.env.GITHUB_TOKEN;
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "portfolio-site",
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

/** Groups a flat day list into Sunday-started week columns, GitHub-style. */
function toWeeks(days: ContributionDay[]): ContributionDay[][] {
  const weeks: ContributionDay[][] = [];
  let current: ContributionDay[] = [];
  for (const day of days) {
    const dow = new Date(`${day.date}T00:00:00Z`).getUTCDay();
    if (dow === 0 && current.length) {
      weeks.push(current);
      current = [];
    }
    current.push(day);
  }
  if (current.length) weeks.push(current);
  return weeks;
}

async function fetchContributions(
  username: string,
): Promise<GitHubData["contributions"] | undefined> {
  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
      { next: { revalidate: 3600 } },
    );
    if (!res.ok) return undefined;
    const raw = (await res.json()) as RawContributions;
    const days: ContributionDay[] = raw.contributions.map((d) => ({
      date: d.date,
      count: d.count,
      level: Math.min(4, Math.max(0, d.level)) as ContributionDay["level"],
    }));
    const total =
      Object.values(raw.total).reduce((a, b) => a + b, 0) ||
      days.reduce((a, d) => a + d.count, 0);
    return { total, weeks: toWeeks(days) };
  } catch {
    return undefined;
  }
}

/** Aggregates everything the GitHub section needs. Never throws. */
export async function getGitHubData(): Promise<GitHubData> {
  const username = parseGitHubUsername(siteConfig.socials.github);
  if (!username) return { configured: false };

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        headers: authHeaders(),
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`,
        { headers: authHeaders(), next: { revalidate: 3600 } },
      ),
    ]);

    if (!userRes.ok) {
      return { configured: true, error: `GitHub returned ${userRes.status}` };
    }

    const user = (await userRes.json()) as RawUser;
    const rawRepos = reposRes.ok ? ((await reposRes.json()) as RawRepo[]) : [];

    const ownRepos = rawRepos.filter((r) => !r.fork && !r.archived);
    const totalStars = ownRepos.reduce((sum, r) => sum + r.stargazers_count, 0);

    const repos: GitHubRepo[] = [...ownRepos]
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 6)
      .map((r) => ({
        id: r.id,
        name: r.name,
        description: r.description,
        htmlUrl: r.html_url,
        stars: r.stargazers_count,
        forks: r.forks_count,
        language: r.language,
        updatedAt: r.updated_at,
        topics: r.topics ?? [],
      }));

    const profile: GitHubProfile = {
      login: user.login,
      name: user.name,
      avatarUrl: user.avatar_url,
      htmlUrl: user.html_url,
      bio: user.bio,
      publicRepos: user.public_repos,
      followers: user.followers,
      following: user.following,
    };

    const contributions = await fetchContributions(username);

    return { configured: true, profile, totalStars, repos, contributions };
  } catch {
    return { configured: true, error: "Could not reach GitHub" };
  }
}
