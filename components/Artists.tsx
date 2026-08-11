'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { artists } from '@/lib/artists';
import { CulturalDivider } from '@/components/CulturalMotif';

export function Artists() {
  return (
    <section id="artists" className="py-24 bg-bg-dark relative">
      <div className="absolute inset-x-0 top-0 opacity-[0.06] pointer-events-none h-40 overflow-hidden">
        <Image src="/images/pattern.jpg" alt="" fill className="object-cover" aria-hidden />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <CulturalDivider className="mb-6" />
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-white mb-4"
          >
            Special Guests & Featured Artists
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-hindi text-xl text-accent-gold"
          >
            हमारे विशेष अतिथि एवं कलाकार
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {artists.map((artist, index) => (
            <motion.div
              key={artist.slug}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <Link
                href={`/artists/${artist.slug}`}
                className="flex flex-col items-center group"
              >
                <div className="w-28 h-28 sm:w-40 sm:h-40 rounded-full overflow-hidden border-4 border-accent-gold/20 group-hover:border-accent-gold transition-all duration-300 relative mb-3 sm:mb-4 shadow-xl">
                  <Image
                    src={artist.image}
                    alt={artist.name}
                    fill
                    className="object-cover object-top group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                    <span className="text-xs font-bold text-white uppercase tracking-wider">
                      View Profile
                    </span>
                  </div>
                </div>

                <h3 className="text-sm sm:text-lg font-bold text-white text-center mb-1 group-hover:text-accent transition-colors px-1">
                  {artist.name}
                </h3>
                <p className="text-xs sm:text-sm text-gray-400 text-center font-medium">{artist.role}</p>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/artists"
            className="inline-block px-6 py-2.5 rounded-full border border-white/20 text-white font-medium hover:bg-white/10 transition-colors"
          >
            View All Artists
          </Link>
        </div>
      </div>
    </section>
  );
}
