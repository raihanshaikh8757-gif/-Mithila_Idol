'use client';

import { motion } from 'motion/react';

const steps = [
  { num: '01', title: 'Register Online', subtitle: 'ऑनलाइन पंजीकरण करें' },
  { num: '02', title: 'Submit Your Audition', subtitle: 'अपना singing performance submit करें' },
  { num: '03', title: 'Talent Evaluation', subtitle: 'प्रतिभा का निष्पक्ष मूल्यांकन' },
  { num: '04', title: 'Selection', subtitle: 'Transparent Selection Process' },
  { num: '05', title: 'Live Stage', subtitle: 'Live Performance & Stage Exposure' },
  { num: '06', title: 'Artist Opportunities', subtitle: 'Original Music & Professional Opportunities' },
];

export function Journey() {
  return (
    <section id="talent-show" className="py-24 bg-bg-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-white mb-4"
          >
            Your Voice. Your Journey.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-hindi text-xl text-accent"
          >
            एक आवाज़ से शुरू होकर, एक पहचान तक।
          </motion.p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-[27px] sm:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 sm:-translate-x-1/2">
            <motion.div 
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-accent to-primary origin-top"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: '-20%' }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
              style={{ height: '100%' }}
            />
          </div>

          <div className="space-y-12 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-0 ${
                  index % 2 === 0 ? 'sm:flex-row-reverse' : ''
                }`}
              >
                {/* Content */}
                <div className={`sm:w-1/2 flex ${index % 2 === 0 ? 'sm:justify-start sm:pl-12' : 'sm:justify-end sm:pr-12'} pl-16 sm:pl-0 w-full`}>
                  <div className="bg-bg-charcoal border border-white/5 p-6 rounded-2xl shadow-xl hover:border-accent/50 transition-colors duration-300 relative group w-full sm:w-[85%]">
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none" />
                    <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                    <p className="font-hindi text-gray-400">{step.subtitle}</p>
                  </div>
                </div>

                {/* Center Node */}
                <div className="absolute left-0 sm:left-1/2 sm:-translate-x-1/2 flex items-center justify-center w-14 h-14 rounded-full bg-bg-dark border-4 border-bg-dark shadow-[0_0_0_2px_rgba(255,255,255,0.1)]">
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold font-heading text-lg shadow-[0_0_15px_rgba(217,70,239,0.5)]">
                    {step.num}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
