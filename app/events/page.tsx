import Image from 'next/image';
import Link from 'next/link';
import { Calendar, MapPin } from 'lucide-react';
import { PageShell } from '@/components/PageShell';
import { events } from '@/lib/events';

export default function EventsPage() {
  return (
    <PageShell>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h1 className="text-4xl sm:text-5xl font-heading font-bold text-white mb-3">
            Upcoming Shows
          </h1>
          <p className="font-hindi text-xl text-accent">आने वाले कार्यक्रम</p>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Mithila Idol auditions aur grand finale ki poori list yahan hai. Detail open karke date, location aur rules padho.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <article
              key={event.slug}
              className="bg-bg-charcoal rounded-2xl overflow-hidden border border-white/5 hover:border-accent/50 transition-all flex flex-col"
            >
              <Link href={`/events/${event.slug}`} className="relative h-52 block">
                <Image src={event.image} alt={event.title} fill className="object-cover" />
              </Link>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-2 text-accent text-sm font-medium mb-2">
                  <Calendar className="w-4 h-4" />
                  {event.date}
                </div>
                <h2 className="text-xl font-bold text-white mb-2">
                  <Link href={`/events/${event.slug}`} className="hover:text-accent transition-colors">
                    {event.title}
                  </Link>
                </h2>
                <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
                  <MapPin className="w-4 h-4 text-primary" />
                  {event.location}
                </div>
                <p className="text-gray-400 text-sm mb-6 flex-grow">{event.desc}</p>
                <Link
                  href={`/events/${event.slug}`}
                  className="text-center py-3 rounded-lg bg-white/5 text-white font-semibold hover:bg-white/10 transition-colors"
                >
                  View Details
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
