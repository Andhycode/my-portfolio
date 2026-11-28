import {
  Code2,
  FolderGit2,
  Globe,
  GraduationCap,
  Monitor,
  Smartphone,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EDUCATION_ENTRIES, LEARNING_AREAS } from "@/data/experience";
import { PROJECTS } from "@/data/projects";
import { cn } from "@/lib/cn";
import type { LearningAreaIcon } from "@/types";

const LEARNING_ICONS: Record<LearningAreaIcon, typeof Globe> = {
  web: Globe,
  mobile: Smartphone,
  desktop: Monitor,
  projects: FolderGit2,
};

export function Experience() {
  return (
    <section
      id="experience"
      aria-label="Experience and education"
      className="border-t border-border/70 py-20 sm:py-24"
    >
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Experience & education"
            title="The journey so far."
            description="Formal education and the technical areas I am actively exploring."
            className="mb-0"
          />
          <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            05 / journey
          </span>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <GraduationCap
                aria-hidden="true"
                className="size-4 text-primary"
              />
              <h3 className="text-sm font-semibold text-foreground">
                Education
              </h3>
            </div>
            <p className="mt-2 text-xs leading-6 text-muted">
              Formal education, most recent first.
            </p>

            <ol className="mt-6">
              {EDUCATION_ENTRIES.map((entry, index) => {
                const isCurrent = entry.status === "In Progress";
                const isLast = index === EDUCATION_ENTRIES.length - 1;

                return (
                  <li key={entry.id} className="relative pb-6 pl-7 last:pb-0">
                    {isLast ? null : (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-[5px] top-3 w-px bg-border"
                      />
                    )}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute left-0 top-2 size-[11px] rounded-full border-2",
                        isCurrent
                          ? "border-primary bg-primary"
                          : "border-border bg-background",
                      )}
                    />
                    <article
                      className={cn(
                        "rounded-xl border p-4",
                        isCurrent
                          ? "border-primary/40 bg-surface/60"
                          : "border-border/70 bg-surface/30",
                      )}
                    >
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
                        <h4 className="text-sm font-semibold tracking-tight text-foreground">
                          {entry.institution}
                        </h4>
                        {isCurrent ? (
                          <span className="rounded-full border border-primary/40 bg-primary/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-primary">
                            In Progress
                          </span>
                        ) : null}
                      </div>
                      {entry.program ? (
                        <p className="mt-1 text-xs leading-6 text-muted">
                          {entry.program}
                        </p>
                      ) : null}
                      <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                        {entry.period}
                      </p>
                    </article>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <Code2 aria-hidden="true" className="size-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">
                Learning & Development
              </h3>
            </div>
            <p className="mt-2 text-xs leading-6 text-muted">
              Technical areas I am actively exploring. No professional
              employment history is listed.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {LEARNING_AREAS.map((area) => {
                const Icon = LEARNING_ICONS[area.icon];
                const relatedProjects = (area.projectIds ?? []).flatMap(
                  (projectId) => {
                    const project = PROJECTS.find(
                      (item) => item.id === projectId,
                    );
                    return project ? [project] : [];
                  },
                );

                return (
                  <article
                    key={area.id}
                    aria-labelledby={`learning-${area.id}`}
                    className="flex h-full flex-col rounded-2xl border border-border bg-surface/40 p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h4
                        id={`learning-${area.id}`}
                        className="text-sm font-semibold text-foreground"
                      >
                        {area.title}
                      </h4>
                      <Icon
                        aria-hidden="true"
                        className="mt-0.5 size-4 shrink-0 text-primary"
                      />
                    </div>
                    <p className="mt-2 text-xs leading-6 text-muted">
                      {area.description}
                    </p>
                    {relatedProjects.length > 0 ? (
                      <ul
                        aria-label="Related projects"
                        className="mt-auto flex flex-wrap gap-1.5 border-t border-border/70 pt-4"
                      >
                        {relatedProjects.map((project) => (
                          <li key={project.id}>
                            <a
                              href="#projects"
                              className="inline-flex min-h-9 items-center rounded-md border border-border/80 bg-background/60 px-2.5 py-1 font-mono text-[10px] text-muted transition-colors duration-150 hover:border-primary/40 hover:text-foreground"
                            >
                              {project.title}
                            </a>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
