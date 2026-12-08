const USER = "aryanference";

const HEADERS = {
  Accept: "application/vnd.github+json",
  "User-Agent": "aryangahlotworks",
  "X-GitHub-Api-Version": "2022-11-28",
};

export interface GithubRepo {
  name: string;
  htmlUrl: string;
  language: string | null;
  stars: number;
  pushedAt: string;
}

export interface GithubSnapshot {
  login: string;
  name: string;
  avatarUrl: string;
  htmlUrl: string;
  publicRepos: number;
  followers: number;
  following: number;
  repos: GithubRepo[];
}

interface UserJson {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
}

interface RepoJson {
  name: string;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
}

/** Public profile + three most recently pushed non-fork repos. Cached for an hour. */
export async function getGithubSnapshot(): Promise<GithubSnapshot | null> {
  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${USER}`, {
        headers: HEADERS,
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${USER}/repos?sort=pushed&per_page=6&type=owner`,
        { headers: HEADERS, next: { revalidate: 3600 } },
      ),
    ]);
    if (!userRes.ok || !reposRes.ok) return null;

    const user = (await userRes.json()) as UserJson;
    const repos = (await reposRes.json()) as RepoJson[];
    if (!user?.login || !Array.isArray(repos)) return null;

    return {
      login: user.login,
      name: user.name?.trim() || user.login,
      avatarUrl: user.avatar_url,
      htmlUrl: user.html_url,
      publicRepos: user.public_repos,
      followers: user.followers,
      following: user.following,
      repos: repos
        .filter((repo) => !repo.fork)
        .slice(0, 3)
        .map((repo) => ({
          name: repo.name,
          htmlUrl: repo.html_url,
          language: repo.language,
          stars: repo.stargazers_count,
          pushedAt: repo.pushed_at,
        })),
    };
  } catch {
    return null;
  }
}
