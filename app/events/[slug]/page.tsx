import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Calendar, MapPin, ArrowLeft } from 'lucide-react';
import { PageShell } from '@/components/PageShell';
import { events, getEventBySlug } from '@/lib/events';

export function generateStaticParams() {
  return events.map((event) => ({ slug: event.slug }));
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) notFound();

  return (
    <PageShell>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/events"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 text-sm"
        >
          <ArrowLeft className="w-4 h-4" /> All Events
        </Link>

        <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden border border-white/10 mb-8">
          <Image src={event.image} alt={event.title} fill className="object-cover" priority />
        </div>

        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-4">
          {event.title}
        </h1>

        <div className="flex flex-wrap gap-4 text-sm text-gray-300 mb-6">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
            <Calendar className="w-4 h-4 text-accent" />
            {event.date}
          </span>
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
            <MapPin className="w-4 h-4 text-primary" />
            {event.location}
          </span>
        </div>

        <p className="text-lg text-gray-300 mb-8 leading-relaxed">{event.desc}</p>

        <div className="bg-bg-charcoal border border-white/10 rounded-2xl p-6 sm:p-8 mb-10">
          <h2 className="text-xl font-bold text-white mb-4">Event Details</h2>
          <ul className="space-y-3">
            {event.details.map((item) => (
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
            Register for Mithila Idol
          </Link>
          <Link
            href="/#contact"
            className="px-8 py-3 rounded-full border border-white/20 text-white font-medium hover:bg-white/10"
          >
            Contact Team
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
