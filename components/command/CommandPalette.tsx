"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import { useTheme } from "next-themes";
import {
  ArrowRight,
  Copy,
  ExternalLink,
  Search,
  SunMoon,
  X,
} from "lucide-react";
import { useReducedMotion } from "motion/react";
import { COMMAND_ITEMS } from "@/data/commands";
import { copyTextToClipboard } from "@/lib/clipboard";
import { COMMAND_PALETTE_EVENT } from "@/lib/command-palette";
import { cn } from "@/lib/cn";
import { IconButton } from "@/components/ui/IconButton";
import type { CommandItem } from "@/types";

const MAX_RESULTS = 8;

function CommandIcon({ command }: { command: CommandItem }) {
  const className = "size-4";

  switch (command.action.type) {
    case "theme":
      return <SunMoon className={className} aria-hidden="true" />;
    case "external":
      return <ExternalLink className={className} aria-hidden="true" />;
    case "copy-email":
      return <Copy className={className} aria-hidden="true" />;
    default:
      return <ArrowRight className={className} aria-hidden="true" />;
  }
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [feedback, setFeedback] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { resolvedTheme, setTheme } = useTheme();
  const reduceMotion = useReducedMotion();

  const closePalette = useCallback(() => {
    const dialog = dialogRef.current;

    if (dialog?.open) {
      dialog.close();
      return;
    }

    setOpen(false);
  }, []);

  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return COMMAND_ITEMS.slice(0, MAX_RESULTS);
    }

    return COMMAND_ITEMS.filter((command) =>
      [
        command.label,
        command.description,
        command.group,
        ...command.keywords,
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery),
    ).slice(0, MAX_RESULTS);
  }, [query]);

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        setOpen(true);
      }
    };

    const onOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(COMMAND_PALETTE_EVENT, onOpen);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(COMMAND_PALETTE_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement;

    document.body.style.overflow = "hidden";
    setQuery("");
    setActiveIndex(0);
    setFeedback("");

    if (!dialog.open) {
      dialog.showModal();
    }

    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;

      if (
        previouslyFocused instanceof HTMLElement &&
        document.contains(previouslyFocused)
      ) {
        previouslyFocused.focus();
      }
    };
  }, [open]);

  const runCommand = useCallback(
    async (command: CommandItem) => {
      const { action } = command;

      if (action.type === "copy-email") {
        const copied = await copyTextToClipboard(action.email);

        setFeedback(
          copied
            ? "Email address copied to the clipboard."
            : `Could not copy the email address. Use ${action.email} instead.`,
        );
        return;
      }

      if (action.type === "theme") {
        setTheme(resolvedTheme === "dark" ? "light" : "dark");
        closePalette();
        return;
      }

      if (action.type === "external") {
        window.open(action.href, "_blank", "noopener,noreferrer");
        closePalette();
        return;
      }

      closePalette();
      window.requestAnimationFrame(() => {
        const section = document.getElementById(action.target);

        if (!section) {
          return;
        }

        section.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "start",
        });
        window.history.replaceState(null, "", `#${action.target}`);
      });
    },
    [closePalette, reduceMotion, resolvedTheme, setTheme],
  );

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((current) =>
        results.length === 0 ? 0 : (current + 1) % results.length,
      );
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((current) =>
        results.length === 0
          ? 0
          : (current - 1 + results.length) % results.length,
      );
      return;
    }

    if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(0);
      return;
    }

    if (event.key === "End") {
      event.preventDefault();
      setActiveIndex(Math.max(results.length - 1, 0));
      return;
    }

    if (event.key === "Enter") {
      const command = results[activeIndex];

      if (command) {
        event.preventDefault();
        void runCommand(command);
      }
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      closePalette();
    }
  };

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) {
      closePalette();
    }
  };

  if (!open) {
    return null;
  }

  const activeId = results[activeIndex]
    ? `command-option-${results[activeIndex].id}`
    : undefined;

  return (
    <dialog
      ref={dialogRef}
      onClose={() => setOpen(false)}
      onClick={handleBackdropClick}
      aria-modal="true"
      aria-labelledby="command-palette-title"
      className="command-dialog m-auto w-[calc(100%-1.5rem)] max-w-xl overflow-hidden rounded-2xl border border-border bg-surface p-0 text-foreground shadow-2xl sm:w-[calc(100%-3rem)]"
    >
      <div className="flex max-h-[80svh] flex-col">
        <div className="border-b border-border p-4 sm:p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                Command palette
              </p>
              <h2
                id="command-palette-title"
                className="mt-2 text-lg font-semibold tracking-tight text-foreground"
              >
                Search sections and actions
              </h2>
            </div>
            <IconButton label="Close command palette" onClick={closePalette}>
              <X className="size-4" aria-hidden="true" />
            </IconButton>
          </div>

          <div className="relative mt-4">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              type="text"
              role="combobox"
              aria-label="Search commands"
              aria-expanded="true"
              aria-controls="command-palette-results"
              aria-activedescendant={activeId}
              aria-autocomplete="list"
              aria-describedby="command-palette-count"
              autoComplete="off"
              spellCheck={false}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActiveIndex(0);
                setFeedback("");
              }}
              onKeyDown={handleKeyDown}
              placeholder="Search commands…"
              className="h-11 w-full rounded-xl border border-border bg-background/70 pl-10 pr-3 text-sm text-foreground placeholder:text-muted focus:border-primary focus-visible:outline-none"
            />
          </div>

          <p
            id="command-palette-count"
            aria-live="polite"
            className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted"
          >
            {results.length === 0
              ? "No commands found"
              : `${results.length} command${results.length === 1 ? "" : "s"}`}
          </p>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-2">
          {results.length > 0 ? (
            <ul
              id="command-palette-results"
              role="listbox"
              aria-label="Commands"
              className="space-y-1"
            >
              {results.map((command, index) => (
                <li
                  key={command.id}
                  id={`command-option-${command.id}`}
                  role="option"
                  aria-selected={index === activeIndex}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => void runCommand(command)}
                  onMouseEnter={() => setActiveIndex(index)}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 transition-colors",
                    index === activeIndex
                      ? "bg-primary/10 text-foreground"
                      : "text-muted hover:bg-surface/70 hover:text-foreground",
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex size-8 shrink-0 items-center justify-center rounded-lg border",
                      index === activeIndex
                        ? "border-primary/40 bg-primary/10 text-primary"
                        : "border-border bg-background/60 text-muted",
                    )}
                  >
                    <CommandIcon command={command} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium text-foreground">
                      {command.label}
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-muted">
                      {command.description}
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                    {command.group}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <div
              role="status"
              className="px-4 py-8 text-center text-sm leading-6 text-muted"
            >
              No commands match “{query}”. Try “projects”, “theme”, or “email”.
            </div>
          )}
        </div>

        <div className="flex min-h-11 flex-wrap items-center justify-between gap-2 border-t border-border px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
          <span>↑↓ navigate · Enter run · Esc close</span>
          {feedback ? (
            <span role="status" aria-live="polite" className="text-primary">
              {feedback}
            </span>
          ) : null}
        </div>
      </div>
    </dialog>
  );
}
