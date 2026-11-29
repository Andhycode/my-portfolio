"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, CircleAlert } from "lucide-react";
import { copyTextToClipboard } from "@/lib/clipboard";
import { cn } from "@/lib/cn";

type CopyStatus = "idle" | "copied" | "error";

type CopyEmailButtonProps = {
  email: string;
  className?: string;
};

const STATUS_MESSAGES: Record<CopyStatus, string> = {
  idle: "",
  copied: "Email address copied to the clipboard.",
  error: "Could not copy the email address. Select it manually instead.",
};

export function CopyEmailButton({ email, className }: CopyEmailButtonProps) {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current) {
        clearTimeout(resetTimer.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    const copied = await copyTextToClipboard(email);

    setStatus(copied ? "copied" : "error");

    if (resetTimer.current) {
      clearTimeout(resetTimer.current);
    }

    resetTimer.current = setTimeout(() => setStatus("idle"), 2400);
  };

  const label =
    status === "copied"
      ? "Copied"
      : status === "error"
        ? "Copy failed"
        : "Copy email";

  const Icon =
    status === "copied" ? Check : status === "error" ? CircleAlert : Copy;

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy email address"
        className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-background/60 px-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors duration-150 hover:border-primary/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none"
      >
        <Icon className="size-3.5" aria-hidden="true" />
        <span aria-hidden="true">{label}</span>
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {STATUS_MESSAGES[status]}
      </span>
    </div>
  );
}
