'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';

export function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-bg-charcoal">
      {/* Decorative patterns */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-5 pointer-events-none">
        <Image
          src="/images/pattern.jpg"
          alt="Mithila Pattern"
          fill
          className="object-cover mix-blend-overlay"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="relative mb-10 lg:mb-0"
          >
            <div className="aspect-[4/5] sm:aspect-[3/4] relative rounded-2xl overflow-hidden shadow-2xl cultural-frame">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 to-transparent z-10" />
              <Image
                src="/images/about-singer.jpg"
                alt="Singer performing on stage"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            
            {/* Floating accent badge */}
            <div className="absolute -bottom-4 right-3 sm:-bottom-6 sm:-right-6 bg-bg-dark border border-accent-gold/30 p-4 sm:p-6 rounded-xl sm:rounded-2xl shadow-xl backdrop-blur-md">
              <div className="text-3xl sm:text-4xl font-heading font-bold text-accent-gold mb-1">01</div>
              <div className="text-xs sm:text-sm font-medium text-gray-300 uppercase tracking-widest">Digital<br/>Season</div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-4 inline-flex items-center gap-2">
              <span className="w-8 h-[1px] bg-accent-gold" />
              <span className="text-accent-gold text-sm font-bold uppercase tracking-widest">About Us</span>
              <span className="text-accent-gold/60 text-xs">✦</span>
            </div>
            
            <h2 className="font-hindi text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
              मिथिला का पहला <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">Singing Talent Show</span>
            </h2>

            <div className="space-y-6 text-gray-400">
              <p className="font-hindi text-lg leading-relaxed">
                मिथिला का पहला गायन प्रतिभा शो एक अनोखा मंच है, जिसे मिथिला क्षेत्र के वास्तविक गायन प्रतिभाओं को खोजने, संवारने और सम्मानित करने के उद्देश्य से बनाया गया है।
              </p>
              
              <p className="text-lg leading-relaxed">
                Mithila Idol is a regional digital talent platform created to discover, encourage and promote hidden singing talent from Mithila and beyond.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { num: '01', text: 'Online Registration', href: '/register' },
                { num: '02', text: 'Submit Your Performance', href: '/register' },
                { num: '03', text: 'Transparent Selection', href: '/#artists' },
              ].map((step) => (
                <Link
                  key={step.num}
                  href={step.href}
                  className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors block"
                >
                  <div className="text-2xl font-heading font-bold text-accent mb-2">{step.num}</div>
                  <div className="text-sm font-medium text-white">{step.text}</div>
                </Link>
              ))}
            </div>

            <div className="mt-12">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 text-accent font-bold text-lg hover:text-white transition-colors group"
              >
                Start Your Journey 
                <span className="transform group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
