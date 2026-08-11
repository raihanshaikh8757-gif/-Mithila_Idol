'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { RegistrationForm } from '@/components/RegistrationForm';
import { motion } from 'motion/react';
import Image from 'next/image';

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-bg-dark text-gray-100 flex flex-col relative overflow-hidden">
      <Navbar />
      
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-[50vh] z-0">
        <Image src="/images/hero-bg.jpg" alt="Background" fill className="object-cover opacity-10" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-gradient-to-b from-bg-dark/50 to-bg-dark" />
      </div>

      <div className="relative z-10 flex-grow pt-24 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-8 sm:mb-12">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-2xl sm:text-4xl md:text-5xl font-heading font-bold text-white mb-3 sm:mb-4 leading-tight"
            >
              Ready to be the next Mithila Idol?
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-hindi text-lg sm:text-2xl text-accent"
            >
              क्या आपकी आवाज़ अगली पहचान बन सकती है?
            </motion.p>
          </div>

          <RegistrationForm />
          
        </div>
      </div>

      <Footer />
    </main>
  );
}
