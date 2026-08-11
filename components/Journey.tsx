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

function ArchitectureBackdrop() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
      {/* Warm temple glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(128,0,32,0.18),transparent_62%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_40%,rgba(212,175,55,0.06),transparent_45%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_60%,rgba(212,175,55,0.05),transparent_40%)]" />

      {/* Left temple arch silhouette */}
      <svg
        className="absolute left-[-4%] top-[8%] h-[85%] w-[42%] max-w-[480px] text-accent-gold opacity-[0.09] hidden sm:block"
        viewBox="0 0 240 520"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Outer arch */}
        <path
          d="M30 500 V180 C30 70 80 20 120 20 C160 20 210 70 210 180 V500"
          stroke="currentColor"
          strokeWidth="2"
        />
        {/* Inner scalloped arch (Mughal-inspired) */}
        <path
          d="M55 500 V200 C55 110 85 55 120 55 C155 55 185 110 185 200 V500"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M75 500 V220 C75 140 95 90 120 90 C145 90 165 140 165 220 V500"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.8"
        />
        {/* Pillar bases */}
        <rect x="24" y="490" width="18" height="18" stroke="currentColor" strokeWidth="1.5" />
        <rect x="198" y="490" width="18" height="18" stroke="currentColor" strokeWidth="1.5" />
        {/* Dome / kalash at top */}
        <path d="M100 20 C100 8 140 8 140 20" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="120" cy="8" r="4" fill="currentColor" opacity="0.7" />
        <line x1="120" y1="4" x2="120" y2="0" stroke="currentColor" strokeWidth="1.5" />
        {/* Jali lattice inside arch */}
        {Array.from({ length: 8 }).map((_, i) => (
          <line
            key={`hl-${i}`}
            x1="80"
            y1={140 + i * 40}
            x2="160"
            y2={140 + i * 40}
            stroke="currentColor"
            strokeWidth="0.6"
            opacity="0.45"
          />
        ))}
        {Array.from({ length: 5 }).map((_, i) => (
          <line
            key={`vl-${i}`}
            x1={85 + i * 18}
            y1="130"
            x2={85 + i * 18}
            y2="460"
            stroke="currentColor"
            strokeWidth="0.6"
            opacity="0.4"
          />
        ))}
      </svg>

      {/* Right temple arch silhouette (mirrored) */}
      <svg
        className="absolute right-[-4%] top-[8%] h-[85%] w-[42%] max-w-[480px] text-accent-gold opacity-[0.09] hidden sm:block scale-x-[-1]"
        viewBox="0 0 240 520"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        <path
          d="M30 500 V180 C30 70 80 20 120 20 C160 20 210 70 210 180 V500"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M55 500 V200 C55 110 85 55 120 55 C155 55 185 110 185 200 V500"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M75 500 V220 C75 140 95 90 120 90 C145 90 165 140 165 220 V500"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.8"
        />
        <rect x="24" y="490" width="18" height="18" stroke="currentColor" strokeWidth="1.5" />
        <rect x="198" y="490" width="18" height="18" stroke="currentColor" strokeWidth="1.5" />
        <path d="M100 20 C100 8 140 8 140 20" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="120" cy="8" r="4" fill="currentColor" opacity="0.7" />
        {Array.from({ length: 8 }).map((_, i) => (
          <line
            key={`hr-${i}`}
            x1="80"
            y1={140 + i * 40}
            x2="160"
            y2={140 + i * 40}
            stroke="currentColor"
            strokeWidth="0.6"
            opacity="0.45"
          />
        ))}
        {Array.from({ length: 5 }).map((_, i) => (
          <line
            key={`vr-${i}`}
            x1={85 + i * 18}
            y1="130"
            x2={85 + i * 18}
            y2="460"
            stroke="currentColor"
            strokeWidth="0.6"
            opacity="0.4"
          />
        ))}
      </svg>

      {/* Soft floor / platform line */}
      <div className="absolute bottom-[6%] left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-accent-gold/25 to-transparent" />
    </div>
  );
}

export function Journey() {
  return (
    <section id="talent-show" className="py-24 bg-bg-dark relative overflow-hidden">
      <ArchitectureBackdrop />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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
                <div
                  className={`sm:w-1/2 flex ${
                    index % 2 === 0 ? 'sm:justify-start sm:pl-12' : 'sm:justify-end sm:pr-12'
                  } pl-16 sm:pl-0 w-full`}
                >
                  <div className="bg-bg-charcoal/90 backdrop-blur-sm border border-accent-gold/10 p-6 rounded-2xl shadow-xl hover:border-accent-gold/40 transition-colors duration-300 relative group w-full sm:w-[85%]">
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none" />
                    <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                    <p className="font-hindi text-gray-400">{step.subtitle}</p>
                  </div>
                </div>

                <div className="absolute left-0 sm:left-1/2 sm:-translate-x-1/2 flex items-center justify-center w-14 h-14 rounded-full bg-bg-dark border-4 border-bg-dark shadow-[0_0_0_2px_rgba(212,175,55,0.25)]">
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold font-heading text-lg shadow-[0_0_15px_rgba(233,30,99,0.45)]">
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
