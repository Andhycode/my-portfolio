import { cn } from "@/lib/cn";
import type { ProjectStatus } from "@/types";

const STATUS_STYLES: Record<ProjectStatus, { badge: string; dot: string }> = {
  Completed: {
    badge: "border-primary/40 bg-primary/10 text-foreground",
    dot: "bg-primary",
  },
  "In Development": {
    badge: "border-accent/40 bg-accent/10 text-foreground",
    dot: "bg-accent",
  },
};

type ProjectStatusBadgeProps = {
  status: ProjectStatus;
  className?: string;
};

export function ProjectStatusBadge({
  status,
  className,
}: ProjectStatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em]",
        STATUS_STYLES[status].badge,
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("size-1.5 rounded-full", STATUS_STYLES[status].dot)}
      />
      {status}
    </span>
  );
}
