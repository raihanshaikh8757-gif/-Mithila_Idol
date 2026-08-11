'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import Image from 'next/image';
import { Mic2, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { MithilaBand } from '@/components/CulturalMotif';

export function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-20">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.jpg"
          alt="Singer performing live on stage"
          fill
          className="object-cover opacity-30"
          priority
          sizes="100vw"
        />
        <Image
          src="/images/pattern.jpg"
          alt=""
          fill
          className="object-cover opacity-[0.07] mix-blend-soft-light pointer-events-none"
          aria-hidden
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-bg-dark/80" />
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[60%] bg-primary/25 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[40%] h-[40%] bg-accent-gold/10 blur-[100px] rounded-full pointer-events-none" />
      </div>

      <div className="absolute top-0 left-0 right-0 z-[1] pt-20 sm:pt-[100px] pointer-events-none opacity-70">
        <MithilaBand />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-8 sm:gap-12 mt-2 sm:mt-4">
        {/* Left */}
        <div className="flex-1 flex flex-col justify-start items-start text-left min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="mb-4 sm:mb-6 flex items-center gap-3"
          >
            <div className="relative w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-2xl bg-gradient-to-br from-primary/50 to-accent-gold/30 border border-accent-gold/30 flex items-center justify-center shadow-[0_0_24px_rgba(212,175,55,0.25)]">
              <Mic2 className="w-6 h-6 sm:w-7 sm:h-7 text-accent-gold" />
              <span className="absolute -right-1 -top-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-gold opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-accent-gold" />
              </span>
            </div>
            <div className="flex flex-col leading-tight min-w-0">
              <span className="text-sm font-bold text-white tracking-wide">Live Auditions Open</span>
              <span className="text-xs text-accent-gold font-medium">Mic on. Stage ready.</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            className="font-hindi text-[1.85rem] leading-[1.08] sm:text-5xl md:text-6xl lg:text-[5rem] font-bold sm:leading-[0.9] mb-3 sm:mb-4"
          >
            <span className="block text-accent-gold mb-1 sm:mb-2 font-heading tracking-tight">
              मिथिला की आवाज़,
            </span>
            <span className="block text-white">अब एक बड़े मंच पर</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.4 }}
            className="text-lg sm:text-2xl text-white/60 font-light mb-4 sm:mb-8 italic"
          >
            Discover. Perform. Shine.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.5 }}
            className="font-hindi text-base sm:text-lg text-white/50 leading-relaxed max-w-lg mb-6 sm:mb-10"
          >
            मिथिला और उससे आगे की उभरती गायन प्रतिभाओं को खोजने, संवारने और एक प्रोफेशनल मंच देने का डिजिटल प्लेटफॉर्म।
          </motion.p>

          {/* Mobile-first CTAs: Register primary */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.6 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-6 mb-8 sm:mb-16 w-full"
          >
            <Link
              href="/register"
              className="px-6 sm:px-8 py-3.5 sm:py-4 bg-gradient-to-r from-primary to-accent text-white font-bold rounded-xl text-center w-full sm:w-auto shadow-lg shadow-accent/20 active:scale-[0.98] transition-transform"
            >
              Start Registration
            </Link>
            <Link
              href="/#artists"
              className="px-6 sm:px-8 py-3.5 sm:py-4 bg-white/10 border border-white/15 text-white font-bold rounded-xl hover:bg-white/15 transition-all text-center w-full sm:w-auto"
            >
              Explore Talent
            </Link>
          </motion.div>

          <div className="flex items-center gap-6 text-white/40 mb-8 sm:mb-0">
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-bold text-white">15K+</span>
              <span className="text-[10px] uppercase tracking-tighter">Registrations</span>
            </div>
            <div className="w-[1px] h-10 bg-white/10" />
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-bold text-white">50+</span>
              <span className="text-[10px] uppercase tracking-tighter">Live Shows</span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 md:gap-12 pt-6 sm:pt-8 border-t border-white/10 w-full mt-2 sm:mt-8"
          >
            {[
              { icon: <Mic2 className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />, text: 'Digital Auditions' },
              { icon: <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />, text: 'Transparent Selection' },
              { icon: <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />, text: 'Live Performance' },
              { icon: <Star className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />, text: 'Artist Opportunities' },
            ].map((item, index) => (
              <div key={index} className="flex flex-col items-start justify-start text-left group">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center mb-2 sm:mb-3 group-hover:scale-105 transition-transform group-hover:border-accent/30">
                  {item.icon}
                </div>
                <span className="text-[11px] sm:text-sm font-bold text-white/70 leading-snug">
                  {item.text}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Ticket card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="w-full lg:w-[400px] bg-bg-charcoal/90 backdrop-blur-xl border border-accent-gold/25 rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-2xl relative shrink-0"
        >
          <div className="absolute -top-3 -right-2 sm:-top-4 sm:-right-4 w-11 h-11 sm:w-12 sm:h-12 bg-accent-gold rounded-full flex items-center justify-center border-4 border-bg-dark z-20">
            <span className="text-black font-bold text-sm sm:text-base">250</span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold mb-2 text-white pr-8">Get Your Ticket to Fame</h3>
          <p className="text-sm text-white/50 mb-5 sm:mb-6">
            Ready to be the next Mithila Idol? Start your audition journey today.
          </p>

          <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
            <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-white/5 rounded-xl sm:rounded-2xl border border-white/5">
              <div className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-xl bg-white/5 flex items-center justify-center font-bold text-accent text-sm">
                01
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-white">Scan QR & Pay Fee</p>
                <p className="text-[11px] opacity-50 text-white">Registration fee: ₹250 only</p>
              </div>
            </div>
            <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-white/5 rounded-xl sm:rounded-2xl border border-white/5">
              <div className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-xl bg-white/5 flex items-center justify-center font-bold text-accent text-sm">
                02
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-white">Upload Performance</p>
                <p className="text-[11px] opacity-50 text-white">Submit 90s - 3m singing video</p>
              </div>
            </div>
          </div>

          <Link
            href="/register"
            className="block w-full py-3.5 sm:py-4 bg-gradient-to-r from-primary to-accent rounded-xl sm:rounded-2xl font-bold text-base sm:text-lg text-white shadow-xl shadow-accent/10 text-center active:scale-[0.98] transition-transform"
          >
            Start Registration
          </Link>
          <p className="text-center mt-3 sm:mt-4 text-[10px] uppercase tracking-widest text-white/30">
            Transparent Selection Process
          </p>
        </motion.div>
      </div>
    </section>
  );
}
