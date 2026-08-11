'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, MapPin } from 'lucide-react';
import { events } from '@/lib/events';

export function Events() {
  return (
    <section id="events" className="py-24 bg-bg-charcoal relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-bg-dark/50" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10 sm:mb-12 gap-4">
          <div>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-white mb-2"
            >
              Upcoming Shows
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-hindi text-lg sm:text-xl text-accent"
            >
              आने वाले कार्यक्रम
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Link
              href="/events"
              className="inline-block px-6 py-2.5 rounded-full border border-white/20 text-white font-medium hover:bg-white/10 transition-colors w-full sm:w-auto text-center"
            >
              View All Events
            </Link>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {events.map((event, index) => (
            <motion.div
              key={event.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-bg-dark rounded-2xl overflow-hidden border border-white/5 hover:border-accent/50 transition-all duration-300 group flex flex-col"
            >
              <Link href={`/events/${event.slug}`} className="relative h-48 sm:h-56 w-full overflow-hidden block">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-bg-dark/90 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-accent" />
                  <span className="text-xs font-bold text-white uppercase tracking-wider">
                    {event.date}
                  </span>
                </div>
              </Link>

              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-white mb-2 line-clamp-2 group-hover:text-accent transition-colors">
                  <Link href={`/events/${event.slug}`}>{event.title}</Link>
                </h3>

                <div className="flex items-center gap-2 text-gray-400 mb-4 text-sm font-medium">
                  <MapPin className="w-4 h-4 text-primary" />
                  {event.location}
                </div>

                <p className="text-gray-400 text-sm mb-6 flex-grow">{event.desc}</p>

                <Link
                  href={`/events/${event.slug}`}
                  className="w-full py-3 rounded-lg bg-white/5 text-white font-semibold hover:bg-white/10 transition-colors mt-auto text-center"
                >
                  View Details
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
