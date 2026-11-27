import type { ReactNode } from "react";
import { Braces, Cpu, MapPin, Terminal } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { cn } from "@/lib/cn";

type FloatingCardProps = {
  className?: string;
  floatClassName?: string;
  sweepClassName?: string;
  children: ReactNode;
};

function FloatingCard({
  className,
  floatClassName,
  sweepClassName,
  children,
}: FloatingCardProps) {
  return (
    <div className={cn("hero-float-card absolute", className)}>
      <div className={cn("hero-float", floatClassName)}>
        <div className="hero-float-surface relative overflow-hidden rounded-xl border border-border bg-background/95 shadow-xl shadow-black/10">
          <span
            aria-hidden="true"
            className={cn(
              "hero-sweep pointer-events-none absolute inset-y-0 -left-1/3 w-2/3",
              sweepClassName,
            )}
          />
          <div className="relative z-10">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
      <div
        aria-hidden="true"
        className="absolute -inset-8 rounded-4xl bg-primary/5 blur-3xl"
      />

      <div className="relative overflow-hidden rounded-2xl border border-border bg-surface/85 shadow-2xl shadow-black/20 backdrop-blur">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-accent" />
            <span className="size-2.5 rounded-full bg-secondary" />
            <span className="size-2.5 rounded-full bg-primary" />
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            andhika@desk
          </p>
          <Terminal className="size-4 text-muted" aria-hidden="true" />
        </div>

        <div className="space-y-5 p-5 font-mono text-xs leading-6 sm:p-6">
          <div>
            <p className="text-muted">
              <span className="text-primary">$</span> whoami
            </p>
            <p className="text-foreground">{PROFILE.name}</p>
          </div>

          <div>
            <p className="text-muted">
              <span className="text-primary">$</span> role --current
            </p>
            <p className="text-secondary">{PROFILE.roles[0]}</p>
          </div>

          <div>
            <p className="text-muted">
              <span className="text-primary">$</span> stack --focus
            </p>
            <p className="text-foreground">
              {PROFILE.focusStack.slice(0, 3).join(" · ")}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {PROFILE.focusStack.map((item) => (
              <span
                key={item}
                className="rounded-md border border-border/80 bg-background/60 px-2 py-1 text-[10px] text-muted"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2 border-t border-border pt-4 text-muted">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-primary"
            />
            <span>system online</span>
            <span className="ml-auto text-primary">200 OK</span>
          </div>
        </div>
      </div>

      <FloatingCard
        className="-bottom-6 -left-4 hidden w-44 sm:block"
        floatClassName="[--float-duration:7.5s] [--float-delay:-1s]"
        sweepClassName="[--sweep-duration:11s] [--sweep-delay:-2s]"
      >
        <div className="p-4">
          <div className="flex items-center gap-2 text-primary">
            <Braces className="size-4" aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-[0.18em]">
              Focus
            </span>
          </div>
          <p className="mt-2 text-sm font-medium text-foreground">
            Web + mobile
          </p>
          <p className="mt-1 text-xs leading-5 text-muted">
            Building useful things.
          </p>
        </div>
      </FloatingCard>

      <FloatingCard
        className="-right-3 top-16 hidden md:block"
        floatClassName="[--float-duration:9s] [--float-delay:-4s]"
        sweepClassName="[--sweep-duration:13s] [--sweep-delay:-7s]"
      >
        <div className="flex items-center gap-2 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
          <MapPin className="size-3 text-secondary" aria-hidden="true" />
          {PROFILE.location}
        </div>
      </FloatingCard>

      <FloatingCard
        className="-bottom-4 -right-4 hidden md:block"
        floatClassName="[--float-duration:8.5s] [--float-delay:-6s]"
        sweepClassName="[--sweep-duration:12s] [--sweep-delay:-4s]"
      >
        <div className="flex items-center gap-2 px-3 py-2">
          <Cpu className="size-4 text-accent" aria-hidden="true" />
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            always compiling
          </span>
        </div>
      </FloatingCard>

      <span
        aria-hidden="true"
        className="absolute -left-2 -top-2 font-mono text-xs text-primary"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="absolute -bottom-6 -right-6 font-mono text-xs text-primary"
      >
        +
      </span>
    </div>
  );
}
