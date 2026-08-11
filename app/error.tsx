'use client';

import Link from 'next/link';
import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-bg-dark text-white px-4 text-center">
      <h1 className="text-3xl font-heading font-bold mb-4">Something went wrong</h1>
      <p className="text-gray-400 mb-8">Page load mein problem aayi. Dobara try karein.</p>
      <div className="flex flex-wrap gap-4 justify-center">
        <button
          onClick={reset}
          className="px-6 py-3 rounded-full bg-gradient-to-r from-primary to-accent text-white font-semibold"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="px-6 py-3 rounded-full border border-white/20 text-white font-medium hover:bg-white/10"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
