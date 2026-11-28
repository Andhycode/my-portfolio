"use client";

import { useCallback, useState } from "react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectModal } from "@/components/projects/ProjectModal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROJECTS } from "@/data/projects";
import type { Project } from "@/types";

export function Projects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const closeProject = useCallback(() => setActiveProject(null), []);

  return (
    <>
      <section
        id="projects"
        aria-label="Featured projects"
        className="border-t border-border/70 py-20 sm:py-24"
      >
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Featured projects"
              title="Things I have built."
              description="A selection of web and application projects, from a digital invitation to a laboratory inventory system."
              className="mb-0"
            />
            <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              04 / projects
            </span>
          </div>

          <div className="mt-10 grid gap-4 sm:gap-6 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={setActiveProject}
                className={project.featured ? "md:col-span-2" : undefined}
              />
            ))}
          </div>
        </Container>
      </section>

      {activeProject ? (
        <ProjectModal project={activeProject} onClose={closeProject} />
      ) : null}
    </>
  );
}
