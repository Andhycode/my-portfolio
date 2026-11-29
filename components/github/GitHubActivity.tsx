"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, GitFork, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PROFILE } from "@/data/profile";
import { isGitHubData } from "@/lib/github";
import { getVisibleSocials } from "@/lib/social";
import type { GitHubData, GitHubRepository } from "@/types";

const PROFILE_HREF =
  getVisibleSocials(PROFILE.socials).find(
    (social) => social.platform === "github",
  )?.href ?? null;
const GITHUB_SECTION_ID = "github";
const LOAD_ROOT_MARGIN = "400px 0px";

const dateFormatter = new Intl.DateTimeFormat("en", {
  year: "numeric",
  month: "short",
  day: "numeric",
});

type LoadState =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; data: GitHubData };

function formatUpdatedAt(value: string): string {
  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? "unknown"
    : dateFormatter.format(date);
}

function RepositoryCard({ repository }: { repository: GitHubRepository }) {
  return (
    <a
      href={repository.htmlUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col rounded-2xl border border-border bg-surface/40 p-5 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-lg hover:shadow-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="min-w-0 break-words text-base font-semibold tracking-tight text-foreground">
          {repository.name}
        </h3>
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 shrink-0 text-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary motion-reduce:transition-none"
        />
        <span className="sr-only">(opens in a new tab)</span>
      </div>

      <p className="mt-3 flex-1 text-sm leading-6 text-muted">
        {repository.description ?? "No description provided."}
      </p>

      {repository.topics.length > 0 ? (
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {repository.topics.slice(0, 3).map((topic) => (
            <li
              key={topic}
              className="rounded-full border border-border bg-background/60 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted"
            >
              {topic}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border/70 pt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
          {repository.language ?? "No language"}
        </span>
        <span className="inline-flex items-center gap-1">
          <Star className="size-3" aria-hidden="true" />
          <span aria-hidden="true">{repository.stars}</span>
          <span className="sr-only">{repository.stars} stars</span>
        </span>
        <span className="inline-flex items-center gap-1">
          <GitFork className="size-3" aria-hidden="true" />
          <span aria-hidden="true">{repository.forks}</span>
          <span className="sr-only">{repository.forks} forks</span>
        </span>
        <span className="ml-auto">Updated {formatUpdatedAt(repository.updatedAt)}</span>
      </div>
    </a>
  );
}

function LoadingState() {
  return (
    <div aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading public GitHub repositories…</span>
      <div className="grid gap-4 sm:grid-cols-2">
        {[0, 1, 2, 3].map((index) => (
          <div
            key={index}
            aria-hidden="true"
            className="flex h-48 animate-pulse flex-col rounded-2xl border border-border bg-surface/40 p-5"
          >
            <div className="h-4 w-2/3 rounded bg-border/70" />
            <div className="mt-4 h-3 w-full rounded bg-border/50" />
            <div className="mt-2 h-3 w-5/6 rounded bg-border/50" />
            <div className="mt-auto flex gap-2 border-t border-border/70 pt-3">
              <div className="h-2.5 w-16 rounded bg-border/50" />
              <div className="h-2.5 w-10 rounded bg-border/50" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function GitHubActivity() {
  const [state, setState] = useState<LoadState>({ status: "loading" });
  const [reloadKey, setReloadKey] = useState(0);
  const [shouldLoad, setShouldLoad] = useState(
    () =>
      typeof window !== "undefined" && typeof IntersectionObserver === "undefined",
  );

  useEffect(() => {
    if (shouldLoad) {
      return;
    }

    const target = document.getElementById(GITHUB_SECTION_ID) ?? document.body;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: LOAD_ROOT_MARGIN },
    );

    observer.observe(target);

    return () => observer.disconnect();
  }, [shouldLoad]);

  useEffect(() => {
    if (!shouldLoad) {
      return;
    }

    const controller = new AbortController();

    const load = async () => {
      setState({ status: "loading" });

      try {
        const response = await fetch("/api/github", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`GitHub request failed with ${response.status}`);
        }

        const data: unknown = await response.json();

        if (!isGitHubData(data)) {
          throw new Error("GitHub response shape was invalid");
        }

        setState({ status: "ready", data });
      } catch {
        if (controller.signal.aborted) {
          return;
        }

        setState({ status: "error" });
      }
    };

    void load();

    return () => controller.abort();
  }, [reloadKey, shouldLoad]);

  if (state.status === "loading") {
    return <LoadingState />;
  }

  if (state.status === "error") {
    return (
      <div
        role="alert"
        className="rounded-2xl border border-border bg-surface/40 p-6"
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
          GitHub unavailable
        </p>
        <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
          Public repository data could not be loaded right now. Nothing is
          shown in its place.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {PROFILE_HREF ? (
            <Button
              href={PROFILE_HREF}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="sm"
            >
              Open GitHub profile
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Button>
          ) : null}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setShouldLoad(true);
              setReloadKey((key) => key + 1);
            }}
          >
            Try again
          </Button>
        </div>
      </div>
    );
  }

  const { profile, repositories } = state.data;

  return (
    <div>
      <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface/40 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span className="font-mono text-xs text-foreground">
            @{profile.login}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            {profile.publicRepos} public{" "}
            {profile.publicRepos === 1 ? "repository" : "repositories"}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            {profile.followers} {profile.followers === 1 ? "follower" : "followers"}
          </span>
        </div>
        {PROFILE_HREF ? (
          <a
            href={PROFILE_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-primary transition-colors hover:text-foreground"
          >
            Open profile
            <ArrowUpRight className="size-3" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        ) : null}
      </div>

      {repositories.length > 0 ? (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {repositories.map((repository) => (
            <RepositoryCard key={repository.id} repository={repository} />
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-2xl border border-border bg-surface/40 p-6">
          <p className="text-sm leading-6 text-muted">
            No public repositories are available right now.
          </p>
          {PROFILE_HREF ? (
            <Button
              href={PROFILE_HREF}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="sm"
              className="mt-4"
            >
              Open GitHub profile
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Button>
          ) : null}
        </div>
      )}
    </div>
  );
}
