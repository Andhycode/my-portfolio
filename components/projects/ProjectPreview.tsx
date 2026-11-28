import { cn } from "@/lib/cn";
import type { Project } from "@/types";

type ProjectPreviewProps = {
  project: Project;
  featured: boolean;
};

function BrowserChrome({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-border/70 bg-surface/70 px-3 py-2">
      <span className="flex gap-1">
        <span className="size-1.5 rounded-full bg-border" />
        <span className="size-1.5 rounded-full bg-border" />
        <span className="size-1.5 rounded-full bg-primary/60" />
      </span>
      <span className="ml-1 truncate font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
        {label}
      </span>
      <span className="ml-auto font-mono text-[10px] text-muted">+</span>
    </div>
  );
}

function InvitationPreview() {
  return (
    <div className="flex h-full flex-col">
      <BrowserChrome label="wedding-invitation" />
      <div className="relative flex flex-1 items-center justify-center p-4 sm:p-6">
        <span className="absolute left-3 top-3 font-mono text-[10px] text-primary">
          +
        </span>
        <span className="absolute bottom-3 right-3 font-mono text-[10px] text-primary">
          +
        </span>

        <div className="w-full max-w-md rounded-xl border border-border bg-surface p-5 shadow-sm sm:p-6">
          <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-primary">
            Digital invitation
          </p>
          <p className="mt-2 text-lg font-semibold tracking-tight text-foreground sm:text-xl">
            Wedding Invitation
          </p>

          <div className="my-4 flex items-center gap-3">
            <span className="h-px flex-1 bg-border" />
            <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-muted">
              Guest view
            </span>
            <span className="h-px flex-1 bg-border" />
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            {["Details", "Countdown", "RSVP"].map((item) => (
              <div
                key={item}
                className="rounded-lg border border-border/80 bg-background/60 px-1.5 py-2"
              >
                <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                  {item}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 flex h-8 items-center justify-center rounded-md border border-dashed border-border bg-background/50 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
            Event information
          </div>
        </div>
      </div>
    </div>
  );
}

function PortfolioPreview() {
  return (
    <div className="flex h-full flex-col">
      <BrowserChrome label="personal-portfolio" />
      <div className="flex-1 p-3 sm:p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="size-4 rounded border border-primary/40 bg-primary/15" />
            <span className="h-1.5 w-10 rounded-full bg-foreground/20" />
          </div>
          <div className="flex gap-1">
            {[0, 1, 2, 3].map((item) => (
              <span
                key={item}
                className="h-1 w-4 rounded-full bg-border"
              />
            ))}
          </div>
        </div>

        <div className="mt-3 grid grid-cols-5 gap-2">
          <div className="col-span-3">
            <div className="h-2 w-4/5 rounded-full bg-foreground/20" />
            <div className="mt-1.5 h-2 w-3/5 rounded-full bg-foreground/10" />
            <div className="mt-2 h-5 w-16 rounded border border-primary/40 bg-primary/10" />
            <div className="mt-2 flex gap-1">
              {[0, 1, 2].map((item) => (
                <span
                  key={item}
                  className="h-3 w-8 rounded border border-border bg-surface/70"
                />
              ))}
            </div>
          </div>

          <div className="col-span-2 rounded-lg border border-border bg-surface/70 p-2">
            <div className="h-1.5 w-2/3 rounded-full bg-border" />
            <div className="mt-1.5 space-y-1">
              {[0, 1, 2].map((item) => (
                <div
                  key={item}
                  className="h-1.5 w-full rounded-full bg-border/70"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1">
          {["Profile", "Skills", "Projects", "Journey"].map((item) => (
            <span
              key={item}
              className="rounded border border-border/80 bg-background/60 px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.12em] text-muted"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function InventoryPreview() {
  return (
    <div className="flex h-full flex-col">
      <BrowserChrome label="simlab-rpl · inventory" />
      <div className="flex-1 p-3 sm:p-4">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
            Lab inventory
          </p>
          <span className="rounded border border-border bg-surface/70 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
            Data
          </span>
        </div>

        <div className="mt-2 overflow-hidden rounded-lg border border-border">
          <div className="grid grid-cols-[1.6fr_0.8fr_0.8fr] gap-2 border-b border-border bg-surface/70 px-2 py-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
            <span>Item</span>
            <span>Stock</span>
            <span>Status</span>
          </div>

          {[0, 1, 2].map((row) => (
            <div
              key={row}
              className="grid grid-cols-[1.6fr_0.8fr_0.8fr] items-center gap-2 border-b border-border/60 px-2 py-2 last:border-b-0"
            >
              <span className="h-1.5 w-4/5 rounded-full bg-foreground/15" />
              <span className="h-1.5 w-6 rounded-full bg-border" />
              <span className="flex items-center gap-1">
                <span
                  className={cn(
                    "size-1.5 rounded-full",
                    row === 0 ? "bg-primary/70" : "bg-accent/70",
                  )}
                />
                <span className="h-1.5 w-6 rounded-full bg-border" />
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectPreview({ project, featured }: ProjectPreviewProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative overflow-hidden border-b border-border bg-background/60",
        featured
          ? "aspect-[16/10] sm:aspect-[16/9] lg:aspect-[21/9]"
          : "aspect-[16/9]",
      )}
    >
      <div className="absolute inset-0 bg-primary/[0.03]" />

      <div className="relative h-full">
        {project.preview === "invitation" ? <InvitationPreview /> : null}
        {project.preview === "portfolio" ? <PortfolioPreview /> : null}
        {project.preview === "inventory" ? <InventoryPreview /> : null}
      </div>
    </div>
  );
}
