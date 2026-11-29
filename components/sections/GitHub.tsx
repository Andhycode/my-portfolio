import { GitHubActivity } from "@/components/github/GitHubActivity";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function GitHub() {
  return (
    <section
      id="github"
      aria-label="GitHub activity"
      className="border-t border-border/70 py-20 sm:py-24"
    >
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="GitHub activity"
            title="Public work on GitHub."
            description="Public repositories fetched from GitHub and cached for about an hour. Contribution graphs are not shown because there is no reliable unauthenticated source."
            className="mb-0 max-w-2xl"
          />
          <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            github / live
          </span>
        </div>

        <div className="mt-10 md:mt-14">
          <GitHubActivity />
        </div>
      </Container>
    </section>
  );
}
