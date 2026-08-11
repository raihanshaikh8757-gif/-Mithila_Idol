'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import Image from 'next/image';
import { Mic2, ShieldCheck, Sparkles, Star } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden pt-28 pb-20">
      {/* Background Image & Sleek Blobs */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.jpg"
          alt="Singer performing live on stage"
          fill
          className="object-cover opacity-30"
          priority
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-bg-dark/80" />
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[60%] bg-primary/20 blur-[120px] rounded-full pointer-events-none"></div> 
        <div className="absolute bottom-0 right-0 w-[40%] h-[40%] bg-accent/10 blur-[100px] rounded-full pointer-events-none"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-12 mt-4">
        
        {/* Left Content Column */}
        <div className="flex-1 flex flex-col justify-start items-start text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="mb-6 flex items-center gap-3"
          >
            <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/40 to-accent/40 border border-white/15 flex items-center justify-center shadow-[0_0_24px_rgba(217,70,239,0.25)]">
              <Mic2 className="w-7 h-7 text-white" />
              <span className="absolute -right-1 -top-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-accent" />
              </span>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-bold text-white tracking-wide">Live Auditions Open</span>
              <span className="text-xs text-accent font-medium">Mic on. Stage ready.</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            className="font-hindi text-5xl sm:text-6xl md:text-7xl lg:text-[5rem] font-bold leading-[0.9] mb-4"
          >
            <span className="block text-accent-gold mb-2 font-heading tracking-tight">मिथिला की आवाज़,</span>
            <span className="block text-white">अब एक बड़े मंच पर</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.4 }}
            className="text-2xl text-white/60 font-light mb-8 italic"
          >
            Discover. Perform. Shine.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.5 }}
            className="font-hindi text-lg text-white/50 leading-relaxed max-w-lg mb-10"
          >
            मिथिला और उससे आगे की उभरती गायन प्रतिभाओं को खोजने, संवारने और एक प्रोफेशनल मंच देने का डिजिटल प्लेटफॉर्म।
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center gap-6 mb-16"
          >
            <Link
              href="/#artists"
              className="px-8 py-4 bg-white text-black font-bold rounded-xl hover:bg-opacity-90 transition-all text-center w-full sm:w-auto"
            >
              Explore Talent
            </Link>
            
            <div className="flex items-center gap-4 text-white/40"> 
              <div className="flex flex-col"> 
                <span className="text-xl font-bold text-white">15K+</span> 
                <span className="text-[10px] uppercase tracking-tighter">Registrations</span> 
              </div> 
              <div className="w-[1px] h-10 bg-white/10"></div> 
              <div className="flex flex-col"> 
                <span className="text-xl font-bold text-white">50+</span> 
                <span className="text-[10px] uppercase tracking-tighter">Live Shows</span> 
              </div> 
            </div>
          </motion.div>
          
          {/* Trust/Feature Row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-12 pt-8 border-t border-white/10 w-full"
          >
            {[
              { icon: <Mic2 className="w-5 h-5 text-accent mb-2" />, text: 'Digital Auditions' },
              { icon: <ShieldCheck className="w-5 h-5 text-accent mb-2" />, text: 'Transparent Selection' },
              { icon: <Sparkles className="w-5 h-5 text-accent mb-2" />, text: 'Live Performance' },
              { icon: <Star className="w-5 h-5 text-accent mb-2" />, text: 'Artist Opportunities' },
            ].map((item, index) => (
              <div key={index} className="flex flex-col items-start justify-start text-left group">
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform group-hover:border-accent/30">
                  {item.icon}
                </div>
                <span className="text-xs sm:text-sm font-bold text-white/70">{item.text}</span>
              </div>
            ))}
          </motion.div>
        </div>
        
        {/* Right Ticket Column */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="w-full lg:w-[400px] bg-bg-charcoal/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl relative shrink-0"
        >
          <div className="absolute -top-4 -right-4 w-12 h-12 bg-accent-gold rounded-full flex items-center justify-center border-4 border-bg-dark z-20">
            <span className="text-black font-bold">250</span>
          </div>
          <h3 className="text-xl font-bold mb-2 text-white">Get Your Ticket to Fame</h3>
          <p className="text-sm text-white/50 mb-6">Ready to be the next Mithila Idol? Start your audition journey today.</p>
          
          <div className="space-y-4 mb-8">
            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-accent/30 transition-all">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center font-bold text-accent">01</div>
              <div>
                <p className="text-sm font-bold text-white">Scan QR & Pay Fee</p>
                <p className="text-[11px] opacity-50 text-white">Registration fee: ₹250 only</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center font-bold text-accent">02</div>
              <div>
                <p className="text-sm font-bold text-white">Upload Performance</p>
                <p className="text-[11px] opacity-50 text-white">Submit 90s - 3m singing video</p>
              </div>
            </div>
          </div>
          
          <Link href="/register" className="block w-full py-4 bg-gradient-to-r from-primary to-accent rounded-2xl font-bold text-lg text-white shadow-xl shadow-accent/10 text-center hover:scale-[1.02] transition-transform">
            Start Registration
          </Link>
          <p className="text-center mt-4 text-[10px] uppercase tracking-widest text-white/30">Transparent Selection Process</p>
        </motion.div>
      </div>

      {/* Decorative Waveform */}
      <div className="absolute bottom-0 left-0 w-full h-24 overflow-hidden opacity-20 pointer-events-none">
        <div className="w-[200%] h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxwYXRoIGQ9Ik0wLDUwIEMxNTAsMTUwIDI1MCwtNTAgNTAwLDUwIEM3NTAsMTUwIDg1MCwtNTAgMTAwMCw1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZDk0NmVmIiBzdHJva2Utd2lkdGg9IjIiLz48L3N2Zz4=')] animate-[slide_10s_linear_infinite]" />
      </div>
    </section>
  );
}
