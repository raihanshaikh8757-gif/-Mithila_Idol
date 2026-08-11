'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { Mic, Users, Globe, Sparkles } from 'lucide-react';

export function TalentShow() {
  const points = [
    { icon: <Mic className="w-6 h-6" />, text: 'Discover Hidden Talent' },
    { icon: <Users className="w-6 h-6" />, text: 'Encourage Youth Participation' },
    { icon: <Globe className="w-6 h-6" />, text: 'Promote Mithila\'s Culture & Language' },
    { icon: <Sparkles className="w-6 h-6" />, text: 'Provide Professional Stage Exposure' },
  ];

  return (
    <section className="py-24 relative bg-bg-dark overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/stage.jpg"
          alt="Live Stage"
          fill
          className="object-cover opacity-20"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-bg-dark via-bg-dark/80 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold text-white mb-4 leading-tight"
          >
            Where Talent Meets <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-gold">the Stage</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-hindi text-2xl text-gray-300 mb-10"
          >
            जहाँ आवाज़ बनती है पहचान
          </motion.p>

          <div className="space-y-6">
            {points.map((point, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                className="flex items-center gap-4 bg-white/5 backdrop-blur-sm border border-white/10 p-4 rounded-xl max-w-md hover:bg-white/10 transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/50 to-accent/50 flex items-center justify-center text-white shrink-0">
                  {point.icon}
                </div>
                <span className="text-lg font-medium text-white">{point.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Sound wave animation overlay */}
      <div className="absolute right-0 bottom-0 w-1/2 h-1/2 pointer-events-none opacity-30 flex items-end justify-end p-8 gap-2">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ height: ['20%', '80%', '40%', '100%', '20%'] }}
            transition={{ duration: 1.5 + Math.random(), repeat: Infinity, ease: "easeInOut" }}
            className="w-3 bg-gradient-to-t from-accent to-primary rounded-t-full"
            style={{ height: '50%' }}
          />
        ))}
      </div>
    </section>
  );
}
