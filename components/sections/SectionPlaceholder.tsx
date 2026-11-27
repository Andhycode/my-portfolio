import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SectionPlaceholderContent } from "@/types";

export function SectionPlaceholder({
  id,
  index,
  eyebrow,
  title,
  description,
}: SectionPlaceholderContent) {
  return (
    <section
      id={id}
      aria-label={title}
      className="border-t border-border/70 py-20 sm:py-24"
    >
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            description={description}
            className="mb-0"
          />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            Section {index} / coming next
          </span>
        </div>

        <div className="mt-10 rounded-2xl border border-dashed border-border bg-surface/40 p-6">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
            Placeholder
          </p>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-muted">
            This section will be implemented in Phase 4. The anchor is
            available now so navigation and active-section tracking work
            correctly.
          </p>
        </div>
      </Container>
    </section>
  );
}
