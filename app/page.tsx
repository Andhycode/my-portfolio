import { Container } from "@/components/ui/Container";

export default function Home() {
  return (
    <main className="flex min-h-svh items-center py-24">
      <Container>
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-primary">
          Portfolio foundation
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground md:text-6xl">
          Andhika Bayuputra
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-7 text-muted md:text-base">
          Foundation is ready. Sections will be added in the next milestone.
        </p>
      </Container>
    </main>
  );
}
