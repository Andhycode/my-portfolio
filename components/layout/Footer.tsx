import { Container } from "@/components/ui/Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-border/80 bg-surface/20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-size-[32px_32px] opacity-[0.1]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 size-2 border-l border-t border-primary/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 size-2 border-b border-r border-primary/60"
      />

      <Container className="relative">
        <div className="flex flex-col gap-6 py-5 sm:flex-row sm:items-end sm:justify-between sm:gap-8 sm:py-6">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-muted">
              © {year} Andhika Bayuputra. All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[10px] tracking-[0.16em] text-muted">
            <span aria-hidden="true" className="size-1.5 bg-primary/50" />
            <span>Made with love, code, and curiosity in Bandung</span>
            <span aria-hidden="true" className="text-border">
              /
            </span>
            <span aria-hidden="true">EOF</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
