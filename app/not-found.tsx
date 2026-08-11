import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-bg-dark text-white px-4 text-center">
      <h1 className="text-5xl font-heading font-bold mb-4">404</h1>
      <p className="text-gray-400 mb-8 text-lg">Yeh page nahi mila.</p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Link
          href="/"
          className="px-6 py-3 rounded-full bg-gradient-to-r from-primary to-accent text-white font-semibold"
        >
          Go Home
        </Link>
        <Link
          href="/register"
          className="px-6 py-3 rounded-full border border-white/20 text-white font-medium hover:bg-white/10"
        >
          Register
        </Link>
        <Link
          href="/events"
          className="px-6 py-3 rounded-full border border-white/20 text-white font-medium hover:bg-white/10"
        >
          Events
        </Link>
      </div>
    </div>
  );
}
