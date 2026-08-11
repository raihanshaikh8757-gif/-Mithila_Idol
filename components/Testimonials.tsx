'use client';

import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "A fantastic platform that truly respects the artist and their craft. Highly recommended for any aspiring singer in the region.",
    name: "Upcoming Artist",
    role: "Season 1 Participant"
  },
  {
    quote: "Mithila Idol provides the exact stage exposure needed to build confidence and kickstart a professional musical journey.",
    name: "Vocal Coach",
    role: "Industry Expert"
  },
  {
    quote: "The transparency and dedication of the organizing team makes this the best singing competition in Bihar.",
    name: "Guest Judge",
    role: "Renowned Musician"
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-white mb-4"
          >
            Artists Speak
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-hindi text-xl text-accent"
          >
            कलाकारों की आवाज़
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-bg-charcoal border border-white/5 p-8 rounded-2xl relative"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-white/5" />
              
              <div className="flex items-center gap-1 text-accent-gold mb-6">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              
              <p className="text-gray-300 mb-8 italic relative z-10 leading-relaxed">
                &quot;{testimonial.quote}&quot;
              </p>
              
              <div>
                <h4 className="font-bold text-white text-lg">{testimonial.name}</h4>
                <p className="text-accent text-sm">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
