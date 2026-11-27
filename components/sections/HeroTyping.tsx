"use client";

import { PROFILE } from "@/data/profile";
import { useTypewriter } from "@/hooks/useTypewriter";

const IDENTITY_SEQUENCE: readonly string[] = [
  PROFILE.name,
  ...PROFILE.roles,
];

export function HeroTyping() {
  const { text, wordIndex, isReducedMotion } = useTypewriter({
    words: IDENTITY_SEQUENCE,
  });
  const isName = wordIndex === 0;

  return (
    <div className="[container-type:inline-size]">
      <p className="font-mono text-xs uppercase tracking-[0.24em] text-primary">
        {isName ? PROFILE.greeting : "I'm a"}
      </p>
      <h1
        aria-label={`${PROFILE.name} — ${PROFILE.roles.join(", ")}`}
        className="mt-4 whitespace-nowrap text-[clamp(1.75rem,10cqw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-foreground"
      >
        <span className="sr-only">
          {`${PROFILE.name} — ${PROFILE.roles[0]}`}
        </span>
        <span aria-hidden="true">{text}</span>
        <span
          aria-hidden="true"
          className="ml-1 inline-block h-[0.82em] w-[0.08em] translate-y-[0.08em] animate-caret bg-primary align-baseline"
        />
      </h1>
      {isReducedMotion ? (
        <p className="mt-2 font-mono text-sm uppercase tracking-[0.18em] text-muted">
          {PROFILE.roles[0]}
        </p>
      ) : null}
    </div>
  );
}
