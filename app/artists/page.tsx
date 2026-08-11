import Image from 'next/image';
import Link from 'next/link';
import { PageShell } from '@/components/PageShell';
import { artists } from '@/lib/artists';

export default function ArtistsPage() {
  return (
    <PageShell>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h1 className="text-4xl sm:text-5xl font-heading font-bold text-white mb-3">
            Special Guests & Featured Artists
          </h1>
          <p className="font-hindi text-xl text-accent">हमारे विशेष अतिथि एवं कलाकार</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {artists.map((artist) => (
            <Link
              key={artist.slug}
              href={`/artists/${artist.slug}`}
              className="flex flex-col items-center group"
            >
              <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden border-4 border-white/5 group-hover:border-accent transition-all mb-4">
                <Image
                  src={artist.image}
                  alt={artist.name}
                  fill
                  className="object-cover object-top group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h2 className="text-lg font-bold text-white text-center group-hover:text-accent transition-colors">
                {artist.name}
              </h2>
              <p className="text-sm text-gray-400 text-center">{artist.role}</p>
              <span className="mt-2 text-xs text-accent font-medium">View Profile →</span>
            </Link>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
