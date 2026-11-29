import { NextResponse } from "next/server";
import type { GitHubData, GitHubProfile, GitHubRepository } from "@/types";

const GITHUB_USERNAME = "Andhycode";
const GITHUB_API = "https://api.github.com";
const REVALIDATE_SECONDS = 60 * 60;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function readString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function readNullableString(value: unknown): string | null {
  return typeof value === "string" ? value : null;
}

function readNumber(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

function readTopics(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((topic): topic is string => typeof topic === "string")
    : [];
}

async function fetchGitHub(path: string): Promise<unknown> {
  const token = process.env.GITHUB_TOKEN?.trim();
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "andhika-portfolio",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${GITHUB_API}${path}`, {
    headers,
    next: { revalidate: REVALIDATE_SECONDS },
  });

  if (!response.ok) {
    throw new Error(`GitHub request failed with status ${response.status}`);
  }

  const data: unknown = await response.json();

  return data;
}

function toProfile(value: unknown): GitHubProfile {
  if (!isRecord(value)) {
    throw new Error("GitHub profile response was not an object");
  }

  return {
    login: readString(value.login),
    name: readNullableString(value.name),
    htmlUrl: readString(value.html_url),
    bio: readNullableString(value.bio),
    publicRepos: readNumber(value.public_repos),
    followers: readNumber(value.followers),
    following: readNumber(value.following),
  };
}

function toRepository(value: unknown): GitHubRepository | null {
  if (!isRecord(value) || value.fork === true || value.archived === true) {
    return null;
  }

  const htmlUrl = readString(value.html_url);
  const name = readString(value.name);

  if (!htmlUrl || !name) {
    return null;
  }

  return {
    id: readNumber(value.id),
    name,
    description: readNullableString(value.description),
    htmlUrl,
    language: readNullableString(value.language),
    stars: readNumber(value.stargazers_count),
    forks: readNumber(value.forks_count),
    topics: readTopics(value.topics),
    updatedAt: readString(value.updated_at),
  };
}

export async function GET() {
  try {
    const [profileResponse, repositoriesResponse] = await Promise.all([
      fetchGitHub(`/users/${GITHUB_USERNAME}`),
      fetchGitHub(
        `/users/${GITHUB_USERNAME}/repos?type=owner&sort=updated&per_page=12`,
      ),
    ]);

    if (!Array.isArray(repositoriesResponse)) {
      throw new Error("GitHub repositories response was not an array");
    }

    const repositories = repositoriesResponse
      .map(toRepository)
      .filter((repository): repository is GitHubRepository => repository !== null)
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
      .slice(0, 6);

    const data: GitHubData = {
      profile: toProfile(profileResponse),
      repositories,
      fetchedAt: new Date().toISOString(),
    };

    return NextResponse.json(data, {
      headers: {
        "Cache-Control": `public, s-maxage=${REVALIDATE_SECONDS}, stale-while-revalidate=86400`,
      },
    });
  } catch {
    return NextResponse.json(
      { error: "GitHub data is temporarily unavailable." },
      {
        status: 502,
        headers: { "Cache-Control": "no-store" },
      },
    );
  }
}
