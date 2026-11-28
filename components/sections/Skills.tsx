import type { IconType } from "react-icons";
import {
  SiCplusplus,
  SiCss,
  SiDart,
  SiFlutter,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiLinux,
  SiMysql,
  SiNextdotjs,
  SiPhp,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import { Braces } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SKILL_CATEGORIES } from "@/data/skills";

const SKILL_ICONS: Partial<Record<string, IconType>> = {
  HTML: SiHtml5,
  CSS: SiCss,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  PHP: SiPhp,
  Dart: SiDart,
  "C++": SiCplusplus,
  "C#": TbBrandCSharp,
  "Next.js": SiNextdotjs,
  Laravel: SiLaravel,
  Flutter: SiFlutter,
  React: SiReact,
  "Tailwind CSS": SiTailwindcss,
  MySQL: SiMysql,
  Supabase: SiSupabase,
  Git: SiGit,
  GitHub: SiGithub,
  "Visual Studio Code": VscVscode,
  Linux: SiLinux,
};

export function Skills() {
  return (
    <section
      id="skills"
      aria-label="Skills and tech stack"
      className="border-t border-border/70 py-20 sm:py-24"
    >
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Skills & tech stack"
            title="Tools I work with."
            description="Programming languages, frameworks, databases, and tools I use for web and application development."
            className="mb-0"
          />
          <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            03 / stack
          </span>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {SKILL_CATEGORIES.map((category, index) => (
            <article
              key={category.id}
              aria-labelledby={`skills-${category.id}`}
              className="flex flex-col rounded-2xl border border-border bg-surface/40 p-5"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3
                  id={`skills-${category.id}`}
                  className="text-sm font-semibold text-foreground"
                >
                  {category.label}
                </h3>
                <span
                  aria-hidden="true"
                  className="font-mono text-[10px] text-muted"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <p className="mt-2 text-xs leading-6 text-muted">
                {category.note}
              </p>

              <ul className="mt-4 flex flex-wrap gap-2 border-t border-border/70 pt-4">
                {category.skills.map((skill) => {
                  const Icon = SKILL_ICONS[skill] ?? Braces;

                  return (
                    <li
                      key={skill}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-background/60 px-2 py-1.5 text-xs text-muted"
                    >
                      <Icon className="size-3.5 shrink-0" aria-hidden="true" />
                      {skill}
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
