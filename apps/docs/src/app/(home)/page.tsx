import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex flex-col justify-center text-center flex-1 gap-4 px-6">
      <h1 className="text-4xl font-bold tracking-tight">Visora</h1>
      <p className="text-lg text-fd-muted-foreground max-w-2xl mx-auto">
        A modular, production-grade charting ecosystem for React. Compose charts
        from primitives, theme with design tokens, and ship with confidence.
      </p>
      <div className="flex justify-center gap-3">
        <Link
          href="/docs"
          className="rounded-md bg-fd-primary px-4 py-2 text-sm font-medium text-fd-primary-foreground"
        >
          Read the docs
        </Link>
        <Link
          href="/docs/getting-started"
          className="rounded-md border px-4 py-2 text-sm font-medium"
        >
          Get started
        </Link>
      </div>
    </div>
  );
}
