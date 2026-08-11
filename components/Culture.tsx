'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

export function Culture() {
  return (
    <section className="py-32 relative bg-bg-charcoal overflow-hidden flex items-center justify-center min-h-[60vh]">
      {/* Subtle Madhubani Pattern Borders */}
      <div className="absolute top-0 left-0 w-full h-32 opacity-20 pointer-events-none">
        <Image src="/images/pattern.jpg" alt="Pattern" fill className="object-cover" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-bg-charcoal" />
      </div>
      <div className="absolute bottom-0 left-0 w-full h-32 opacity-20 pointer-events-none">
        <Image src="/images/pattern.jpg" alt="Pattern" fill className="object-cover transform rotate-180" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-gradient-to-t from-transparent to-bg-charcoal" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-4 mb-8"
        >
          <span className="w-12 h-[1px] bg-accent-gold" />
          <span className="text-accent-gold font-bold tracking-[0.2em] uppercase text-sm">Our Essence</span>
          <span className="w-12 h-[1px] bg-accent-gold" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold text-white mb-6 leading-tight"
        >
          Culture <span className="text-accent">•</span> Music <span className="text-accent">•</span> Confidence
        </motion.h2>

        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-hindi text-2xl sm:text-3xl text-gray-300 mb-12"
        >
          संस्कृति <span className="text-primary">•</span> संगीत <span className="text-primary">•</span> आत्मविश्वास
        </motion.h3>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl sm:text-2xl text-gray-400 font-light leading-relaxed max-w-3xl mx-auto"
        >
          &quot;Mithila Idol is not only a singing platform. It is a celebration of Mithila&apos;s culture, language, music and emerging artists.&quot;
        </motion.p>
        
      </div>
    </section>
  );
}
