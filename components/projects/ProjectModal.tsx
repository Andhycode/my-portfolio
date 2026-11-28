"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import { ExternalLink, X } from "lucide-react";
import { IconButton } from "@/components/ui/IconButton";
import { ProjectStatusBadge } from "@/components/projects/ProjectStatusBadge";
import { getVisibleProjectLinks } from "@/lib/projects";
import type { Project } from "@/types";

type ProjectModalProps = {
  project: Project;
  onClose: () => void;
};

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = `project-${project.id}-dialog-title`;
  const descriptionId = `project-${project.id}-dialog-description`;
  const techId = `project-${project.id}-dialog-tech`;
  const linksId = `project-${project.id}-dialog-links`;
  const links = getVisibleProjectLinks(project.links);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement;
    const handleClose = () => onClose();

    document.body.style.overflow = "hidden";
    dialog.addEventListener("close", handleClose);

    if (!dialog.open) {
      dialog.showModal();
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      document.body.style.overflow = previousOverflow;

      if (dialog.open) {
        dialog.close();
      }

      if (
        previouslyFocused instanceof HTMLElement &&
        document.contains(previouslyFocused)
      ) {
        previouslyFocused.focus();
      }
    };
  }, [onClose]);

  function handleBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      onClick={handleBackdropClick}
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      className="project-dialog m-auto w-[calc(100%-1.5rem)] max-w-3xl overflow-hidden rounded-2xl border border-border bg-surface p-0 text-foreground shadow-2xl sm:w-[calc(100%-3rem)]"
    >
      <div className="flex max-h-[90svh] flex-col">
        <div className="flex items-start justify-between gap-4 border-b border-border p-5 sm:p-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Project {project.index}
            </p>
            <h3
              id={titleId}
              className="mt-2 text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
            >
              {project.title}
            </h3>
          </div>

          <IconButton
            label="Close project details"
            onClick={onClose}
            className="shrink-0"
          >
            <X className="size-4" aria-hidden="true" />
          </IconButton>
        </div>

        <div className="overflow-y-auto p-5 sm:p-6">
          <p
            id={descriptionId}
            className="text-sm leading-7 text-foreground/90 sm:text-base"
          >
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <ProjectStatusBadge status={project.status} />
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              {project.technologies.length} technologies
            </span>
          </div>

          <section aria-labelledby={techId} className="mt-6">
            <h4
              id={techId}
              className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted"
            >
              Tech stack
            </h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <li
                  key={technology}
                  className="rounded-md border border-border/80 bg-background/60 px-2.5 py-1.5 font-mono text-[11px] text-muted"
                >
                  {technology}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby={linksId} className="mt-6">
            <h4
              id={linksId}
              className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted"
            >
              Links
            </h4>

            {links.length > 0 ? (
              <ul className="mt-3 flex flex-wrap gap-2">
                {links.map((link) => (
                  <li key={`${link.kind}-${link.href}`}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background/60 px-3 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                    >
                      {link.label}
                      <ExternalLink
                        className="size-3.5"
                        aria-hidden="true"
                      />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm leading-6 text-muted">
                No public repository or demo link available.
              </p>
            )}
          </section>
        </div>
      </div>
    </dialog>
  );
}
