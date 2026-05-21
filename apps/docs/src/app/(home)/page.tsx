import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex flex-col justify-center text-center flex-1">
      <h1 className="text-3xl font-bold mb-4">Visora Documentation</h1>
      <p>
        Explore chart APIs, composition patterns, and examples in{" "}
        <Link href="/docs" className="font-medium underline">
          /docs
        </Link>{" "}
        powered by Fumadocs.
      </p>
    </div>
  );
}
