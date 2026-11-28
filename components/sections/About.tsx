import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ABOUT } from "@/data/about";
import { cn } from "@/lib/cn";

export function About() {
  return (
    <section
      id="about"
      aria-label="About me"
      className="border-t border-border/70 py-20 sm:py-24"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="flex items-start justify-between gap-4">
              <SectionHeading
                eyebrow={ABOUT.eyebrow}
                title={ABOUT.title}
                className="mb-0"
              />
              <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-muted sm:block">
                02 / about
              </span>
            </div>

            <p className="mt-8 max-w-2xl text-base leading-8 text-foreground/90 sm:text-lg sm:leading-9">
              {ABOUT.narrative}
            </p>

            <ul className="mt-8 flex flex-wrap gap-2">
              {ABOUT.focus.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-border bg-surface/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative lg:col-span-5">
            <span
              aria-hidden="true"
              className="absolute -left-2 -top-2 font-mono text-xs text-primary"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="absolute -bottom-2 -right-2 font-mono text-xs text-primary"
            >
              +
            </span>

            <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border border-border bg-surface/40">
              {ABOUT.facts.map((fact, index) => (
                <div
                  key={fact.label}
                  className={cn(
                    "p-4",
                    index < 2 && "border-b border-border/70",
                    index % 2 === 1 && "border-l border-border/70",
                  )}
                >
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-foreground">
                    {fact.value}
                    {fact.isPlaceholder ? (
                      <span
                        className="ml-1 text-accent"
                        title="Placeholder value — not yet confirmed"
                      >
                        <span aria-hidden="true">*</span>
                        <span className="sr-only"> (placeholder)</span>
                      </span>
                    ) : null}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              <span className="text-primary">$</span> currently · learning,
              experimenting, improving
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
