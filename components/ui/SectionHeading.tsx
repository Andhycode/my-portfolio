import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  eyebrowRule?: boolean;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  eyebrowRule = false,
  className,
}: SectionHeadingProps) {
  return (
    <header
      className={cn(
        "mb-10 md:mb-14",
        align === "center" && "text-center",
        className,
      )}
    >
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.24em] text-primary">
        {eyebrow}
        {eyebrowRule ? (
          <span
            aria-hidden="true"
            className="ml-3 inline-block h-px w-8 translate-y-[-2px] bg-primary/60"
          />
        ) : null}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 max-w-2xl text-sm leading-7 text-muted md:text-base",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      ) : null}
    </header>
  );
}
