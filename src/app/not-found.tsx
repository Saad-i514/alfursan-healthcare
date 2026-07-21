import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 font-display text-3xl font-bold text-white">That page took a day off</h1>
      <p className="mt-3 text-body">Head back to the top.</p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-black hover:bg-accent-glow"
      >
        Back home
      </Link>
    </main>
  );
}
