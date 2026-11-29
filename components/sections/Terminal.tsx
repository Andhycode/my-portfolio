import { DeveloperTerminal } from "@/components/terminal/DeveloperTerminal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Terminal() {
  return (
    <section
      id="terminal"
      aria-label="Developer terminal"
      className="border-t border-border/70 py-20 sm:py-24"
    >
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Developer terminal"
            title="Ask the portfolio directly."
            description="A simulated terminal with an allowlisted command set. It never executes system commands and only reports real portfolio data."
            className="mb-0 max-w-2xl"
          />
          <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            terminal / interactive
          </span>
        </div>

        <div className="mt-10 md:mt-14">
          <DeveloperTerminal />
        </div>
      </Container>
    </section>
  );
}
