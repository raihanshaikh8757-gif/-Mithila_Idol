'use client';

import { motion } from 'motion/react';
import { Headphones, MonitorPlay, Trophy, Scale } from 'lucide-react';

const features = [
  {
    icon: <Headphones className="w-8 h-8" />,
    title: 'Premium Sound, Affordable Experience',
    desc: 'हर उभरते गायक को professional sound, quality stage setup और शानदार performance experience.',
  },
  {
    icon: <MonitorPlay className="w-8 h-8" />,
    title: 'Digital Talent Platform',
    desc: 'मिथिला की प्रतिभाओं को खोजने, पहचानने और आगे बढ़ाने का modern digital मंच.',
  },
  {
    icon: <Trophy className="w-8 h-8" />,
    title: 'Discover • Win • Create',
    desc: 'प्रतियोगिता से लेकर original music creation तक कलाकारों को नई opportunities.',
  },
  {
    icon: <Scale className="w-8 h-8" />,
    title: 'Transparent Selection',
    desc: 'निष्पक्ष चयन प्रक्रिया, समान अवसर और कलाकारों की creative freedom.',
  },
];

export function Features() {
  return (
    <section className="py-24 bg-bg-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-hindi text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4"
          >
            मिथिला आइडल को क्या बनाता है खास?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-accent font-heading italic"
          >
            Talent First. Culture Always.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-bg-dark border border-white/5 p-8 rounded-2xl hover:border-accent/30 transition-all duration-300 group hover:-translate-y-2 hover:shadow-[0_10px_30px_-15px_rgba(217,70,239,0.3)] relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
              
              <div className="w-16 h-16 rounded-xl bg-white/5 flex items-center justify-center text-accent mb-6 group-hover:scale-110 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                {feature.icon}
              </div>
              
              <h3 className="text-xl font-bold text-white mb-4 leading-tight">{feature.title}</h3>
              
              <p className="font-hindi text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
