import type { Adapter } from "../index.ts";
import { mergeJson } from "./utils.ts";

interface GitHubAdapterOptions {
  token: string;
  owner: string;
  repo: string;
  path: string;
  branch?: string;
  message?: string;
}

export function githubAdapter({ token, owner, repo, path, branch = "main", message = "chore: update content" }: GitHubAdapterOptions): Adapter {
  const url = `https://api.github.com/repos/${owner}/${repo}/contents/${path}`;

  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "Content-Type": "application/json",
  };

  return {
    async save(data) {
      let current: Record<string, unknown> = {};
      let sha: string | null = null;
      const response = await fetch(`${url}?ref=${branch}`, { headers });

      if (response.ok) {
        const file = (await response.json()) as {
          content: string;
          sha: string;
        };

        current = JSON.parse(atob(file.content.replaceAll("\n", "")));
        ({ sha } = file);
      }

      await fetch(url, {
        method: "PUT",
        headers,
        body: JSON.stringify({
          message,
          branch,
          sha,
          content: btoa(mergeJson(current, data)),
        }),
      });
    },
  };
}
