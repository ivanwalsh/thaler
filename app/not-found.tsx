import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex-1 flex items-center justify-center">
      <div className="text-center">
        <p className="text-6xl font-bold text-zinc-200 dark:text-zinc-800">404</p>
        <h1 className="mt-4 text-xl font-semibold text-zinc-700 dark:text-zinc-300">
          Endpoint not found
        </h1>
        <Link href="/docs/quotes/get-quote" className="mt-4 inline-block text-sm text-indigo-500 hover:text-indigo-400">
          Go to API reference →
        </Link>
      </div>
    </main>
  );
}
