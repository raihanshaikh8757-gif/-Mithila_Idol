import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { PageShell } from '@/components/PageShell';
import { artists, getArtistBySlug } from '@/lib/artists';

export function generateStaticParams() {
  return artists.map((artist) => ({ slug: artist.slug }));
}

export default async function ArtistDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const artist = getArtistBySlug(slug);
  if (!artist) notFound();

  return (
    <PageShell>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/artists"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 text-sm"
        >
          <ArrowLeft className="w-4 h-4" /> All Artists
        </Link>

        <div className="flex flex-col sm:flex-row gap-8 items-center sm:items-start mb-10">
          <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full overflow-hidden border-4 border-accent/40 shrink-0">
            <Image
              src={artist.image}
              alt={artist.name}
              fill
              className="object-cover object-top"
              priority
            />
          </div>
          <div className="text-center sm:text-left">
            <p className="text-accent font-medium mb-2">{artist.role}</p>
            <h1 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-4">
              {artist.name}
            </h1>
            <p className="text-gray-300 leading-relaxed max-w-xl">{artist.bio}</p>
          </div>
        </div>

        <div className="bg-bg-charcoal border border-white/10 rounded-2xl p-6 sm:p-8 mb-10">
          <h2 className="text-xl font-bold text-white mb-4">Highlights</h2>
          <ul className="space-y-3">
            {artist.highlights.map((item) => (
              <li key={item} className="text-gray-400 flex gap-3">
                <span className="text-accent mt-1">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-4">
          <Link
            href="/register"
            className="px-8 py-3 rounded-full bg-gradient-to-r from-primary to-accent text-white font-bold"
          >
            Join Mithila Idol
          </Link>
          <Link
            href="/#artists"
            className="px-8 py-3 rounded-full border border-white/20 text-white font-medium hover:bg-white/10"
          >
            Back to Home Artists
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
