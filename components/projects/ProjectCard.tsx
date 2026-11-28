import { ArrowUpRight } from "lucide-react";
import { ProjectPreview } from "@/components/projects/ProjectPreview";
import { ProjectStatusBadge } from "@/components/projects/ProjectStatusBadge";
import { cn } from "@/lib/cn";
import type { Project } from "@/types";

type ProjectCardProps = {
  project: Project;
  onOpen: (project: Project) => void;
  className?: string;
};

export function ProjectCard({
  project,
  onOpen,
  className,
}: ProjectCardProps) {
  const featured = project.featured ?? false;
  const titleId = `project-${project.id}-title`;

  return (
    <article
      aria-labelledby={titleId}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface/40 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-black/5 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/60 focus-within:ring-offset-2 focus-within:ring-offset-background motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        className,
      )}
    >
      <ProjectPreview project={project} featured={featured} />

      <div
        className={cn(
          "flex flex-1 flex-col p-5 sm:p-6",
          featured && "lg:p-7",
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <ProjectStatusBadge status={project.status} />
          <span
            aria-hidden="true"
            className="font-mono text-[10px] tracking-[0.16em] text-muted"
          >
            P-{project.index}
          </span>
        </div>

        <h3
          id={titleId}
          className={cn(
            "mt-4 font-semibold tracking-tight text-foreground",
            featured ? "text-2xl sm:text-3xl" : "text-xl",
          )}
        >
          <button
            type="button"
            onClick={() => onOpen(project)}
            aria-haspopup="dialog"
            className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {project.title}
            <span className="sr-only"> — open project details</span>
          </button>
        </h3>

        <p
          className={cn(
            "mt-2 text-sm leading-7 text-muted",
            featured && "max-w-xl",
          )}
        >
          {project.description}
        </p>

        <ul
          aria-label={`${project.title} technologies`}
          className="mt-4 flex flex-wrap gap-1.5"
        >
          {project.technologies.map((technology) => (
            <li
              key={technology}
              className="rounded-md border border-border/80 bg-background/60 px-2 py-1 font-mono text-[10px] text-muted"
            >
              {technology}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted transition-colors group-hover:text-primary">
            View details
          </span>
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 text-muted transition-[color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary motion-reduce:transition-none"
          />
        </div>
      </div>
    </article>
  );
}
