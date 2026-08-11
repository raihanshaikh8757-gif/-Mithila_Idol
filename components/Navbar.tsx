'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/#about' },
    { name: 'Talent Show', href: '/#talent-show' },
    { name: 'Artists', href: '/artists' },
    { name: 'Events', href: '/events' },
    { name: 'Gallery', href: '/#gallery' },
    { name: 'Contact', href: '/#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled || mobileMenuOpen
          ? 'h-16 sm:h-[80px] border-b border-accent-gold/15 bg-bg-dark/90 backdrop-blur-md'
          : 'h-16 sm:h-[100px] bg-transparent'
      }`}
    >
      <div className="h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
        <Link href="/" className="flex items-center gap-2 sm:gap-3 group min-w-0">
          <div className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full bg-gradient-to-tr from-primary to-accent-gold flex items-center justify-center text-white font-heading font-bold text-lg sm:text-xl border border-accent-gold/40 shadow-[0_0_16px_rgba(212,175,55,0.2)]">
            म
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-sm sm:text-lg font-heading font-bold tracking-tight leading-tight uppercase text-white truncate">
              Mithila Idol
            </span>
            <span className="hidden sm:block text-[10px] text-accent-gold font-medium tracking-[0.2em] uppercase">
              Culture • Music • Confidence
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-white/70">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href} className="hover:text-accent transition-colors">
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            href="/register"
            className="lg:hidden px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-gradient-to-r from-primary to-accent text-white text-[11px] sm:text-xs font-bold uppercase tracking-wide active:scale-95 transition-all"
          >
            Register
          </Link>
          <Link
            href="/register"
            className="hidden lg:inline-block px-6 py-2.5 bg-gradient-to-r from-primary to-accent rounded-full text-white text-sm font-bold shadow-lg shadow-accent/20 border border-white/10 active:scale-95 transition-all uppercase tracking-wide"
          >
            Register Now
          </Link>
          <button
            className="lg:hidden text-gray-300 hover:text-white focus:outline-none p-1"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-bg-charcoal/98 backdrop-blur-xl border-b border-white/5 overflow-hidden max-h-[calc(100svh-4rem)] overflow-y-auto"
          >
            <div className="px-4 pt-2 pb-6 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-base font-medium text-gray-300 hover:text-white px-2 py-3 border-b border-white/5"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-4 px-6 py-3.5 rounded-full bg-gradient-to-r from-primary to-accent text-white font-semibold text-center w-full"
              >
                Register Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
