import type { GitHubData, GitHubProfile, GitHubRepository } from "@/types";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isString(value: unknown): value is string {
  return typeof value === "string";
}

function isNullableString(value: unknown): value is string | null {
  return value === null || typeof value === "string";
}

function isNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isProfile(value: unknown): value is GitHubProfile {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isString(value.login) &&
    isNullableString(value.name) &&
    isString(value.htmlUrl) &&
    isNullableString(value.bio) &&
    isNumber(value.publicRepos) &&
    isNumber(value.followers) &&
    isNumber(value.following)
  );
}

function isRepository(value: unknown): value is GitHubRepository {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isNumber(value.id) &&
    isString(value.name) &&
    isNullableString(value.description) &&
    isString(value.htmlUrl) &&
    isNullableString(value.language) &&
    isNumber(value.stars) &&
    isNumber(value.forks) &&
    Array.isArray(value.topics) &&
    value.topics.every(isString) &&
    isString(value.updatedAt)
  );
}

export function isGitHubData(value: unknown): value is GitHubData {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isProfile(value.profile) &&
    Array.isArray(value.repositories) &&
    value.repositories.every(isRepository) &&
    isString(value.fetchedAt)
  );
}
