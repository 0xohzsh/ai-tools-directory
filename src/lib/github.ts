import { GitHubStats, GitHubStatsMap } from "@/types";

const GITHUB_API = "https://api.github.com/repos";

async function fetchRepoStats(repo: string): Promise<GitHubStats | null> {
  try {
    const res = await fetch(`${GITHUB_API}/${repo}`, {
      headers: {
        Accept: "application/vnd.github.v3+json",
        ...(process.env.GITHUB_TOKEN
          ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
          : {}),
      },
      next: { revalidate: 86400 }, // Cache each fetch for 24 hours
    });

    if (!res.ok) return null;

    const data = await res.json();
    return {
      stars: data.stargazers_count ?? 0,
      forks: data.forks_count ?? 0,
      updatedAt: data.updated_at ?? "",
    };
  } catch {
    return null;
  }
}

export async function fetchAllStats(
  repos: readonly string[]
): Promise<GitHubStatsMap> {
  // Deduplicate repos
  const unique = [...new Set(repos)];

  // Batch in groups of 10 to avoid overwhelming the API
  const batchSize = 10;
  const results: Record<string, GitHubStats> = {};

  for (let i = 0; i < unique.length; i += batchSize) {
    const batch = unique.slice(i, i + batchSize);
    const batchResults = await Promise.all(
      batch.map(async (repo) => {
        const stats = await fetchRepoStats(repo);
        return [repo, stats] as const;
      })
    );

    for (const [repo, stats] of batchResults) {
      if (stats) {
        results[repo] = stats;
      }
    }
  }

  return results;
}
