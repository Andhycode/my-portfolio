"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { useTheme } from "next-themes";
import { Terminal } from "lucide-react";
import {
  TERMINAL_PROMPT,
  TERMINAL_WELCOME,
} from "@/data/terminal";
import { runTerminalCommand } from "@/lib/terminal";

type TerminalLine = {
  id: number;
  kind: "command" | "output";
  text: string;
};

function createLine(
  id: number,
  kind: TerminalLine["kind"],
  text: string,
): TerminalLine {
  return { id, kind, text };
}

export function DeveloperTerminal() {
  const [lines, setLines] = useState<TerminalLine[]>(() =>
    TERMINAL_WELCOME.map((text, index) => createLine(index, "output", text)),
  );
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const nextId = useRef(TERMINAL_WELCOME.length);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const output = outputRef.current;

    if (output) {
      output.scrollTop = output.scrollHeight;
    }
  }, [lines]);

  const appendLines = (kind: TerminalLine["kind"], textLines: readonly string[]) => {
    setLines((current) => [
      ...current,
      ...textLines.map((text) => {
        const line = createLine(nextId.current, kind, text);
        nextId.current += 1;
        return line;
      }),
    ]);
  };

  const submitCommand = (rawValue: string) => {
    const command = rawValue.trim();

    if (!command) {
      return;
    }

    setHistory((current) => [...current, command]);
    setHistoryIndex(-1);
    setValue("");

    const result = runTerminalCommand(command);

    if (result.action === "clear") {
      setLines([]);
      return;
    }

    if (result.action === "toggle-theme") {
      const currentTheme = resolvedTheme === "light" ? "light" : "dark";
      const nextTheme = currentTheme === "dark" ? "light" : "dark";

      setTheme(nextTheme);
      appendLines("command", [`${TERMINAL_PROMPT} ${command}`]);
      appendLines("output", [`Theme switched to ${nextTheme}.`]);
      return;
    }

    appendLines("command", [`${TERMINAL_PROMPT} ${command}`]);
    appendLines("output", result.lines);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      submitCommand(value);
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();

      if (history.length === 0) {
        return;
      }

      const nextIndex =
        historyIndex === -1
          ? history.length - 1
          : Math.max(historyIndex - 1, 0);

      setHistoryIndex(nextIndex);
      setValue(history[nextIndex] ?? "");
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();

      if (historyIndex === -1) {
        return;
      }

      const nextIndex = historyIndex + 1;

      if (nextIndex >= history.length) {
        setHistoryIndex(-1);
        setValue("");
        return;
      }

      setHistoryIndex(nextIndex);
      setValue(history[nextIndex] ?? "");
    }
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-border bg-surface/60 shadow-xl shadow-black/5">
      <span
        aria-hidden="true"
        className="absolute left-6 top-0 h-px w-16 bg-primary/60"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-px -right-px size-3 border-b border-r border-primary/50"
      />

      <div className="flex flex-wrap items-center gap-2 border-b border-border/80 bg-surface/70 px-4 py-3 sm:px-5">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2 rounded-full bg-accent/80" />
          <span className="size-2 rounded-full bg-secondary/80" />
          <span className="size-2 rounded-full bg-primary/80" />
        </span>
        <span className="ml-1 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
          <Terminal className="size-3.5" aria-hidden="true" />
          guest@andhika
        </span>
        <span className="ml-auto rounded-full border border-border/80 bg-background/60 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
          allowlisted commands
        </span>
      </div>

      <div
        ref={outputRef}
        role="log"
        aria-live="polite"
        aria-relevant="additions"
        aria-label="Terminal output"
        className="max-h-80 overflow-y-auto px-4 py-4 font-mono text-xs leading-6 sm:px-5 sm:py-5"
      >
        {lines.map((line) => (
          <p
            key={line.id}
            className={
              line.kind === "command"
                ? "whitespace-pre-wrap break-words text-foreground"
                : "whitespace-pre-wrap break-words text-muted"
            }
          >
            {line.text || "\u00A0"}
          </p>
        ))}
      </div>

      <div className="border-t border-border/80 bg-background/40 px-4 py-3 sm:px-5">
        <label htmlFor="terminal-input" className="sr-only">
          Terminal command
        </label>
        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="shrink-0 text-primary" aria-hidden="true">
            {TERMINAL_PROMPT}
          </span>
          <input
            ref={inputRef}
            id="terminal-input"
            type="text"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            aria-describedby="terminal-input-help"
            placeholder="Type a command…"
            className="min-w-0 flex-1 bg-transparent py-1 text-foreground placeholder:text-muted focus-visible:outline-none"
          />
        </div>
        <p
          id="terminal-input-help"
          className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted"
        >
          Enter to run · ↑↓ for history · Type “help” for commands
        </p>
      </div>
    </div>
  );
}
