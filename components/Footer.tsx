import Link from 'next/link';
import { Facebook, Instagram, Youtube, Twitter } from 'lucide-react';

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/#about' },
  { name: 'Talent Show', href: '/#talent-show' },
  { name: 'Artists', href: '/artists' },
  { name: 'Events', href: '/events' },
  { name: 'Gallery', href: '/#gallery' },
  { name: 'Contact', href: '/#contact' },
  { name: 'Register', href: '/register' },
];

const legalLinks = [
  { name: 'Privacy Policy', href: '/privacy' },
  { name: 'Terms of Use', href: '/terms' },
  { name: 'Disclaimer', href: '/disclaimer' },
  { name: 'Refund & Cancellation Policy', href: '/refund' },
  { name: 'FAQ', href: '/#faq' },
];

const socialLinks = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/search/top?q=Mithila%20Idol',
    icon: Facebook,
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/explore/tags/mithilaidol/',
    icon: Instagram,
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/results?search_query=Mithila+Idol',
    icon: Youtube,
  },
  {
    name: 'Twitter',
    href: 'https://x.com/search?q=Mithila%20Idol',
    icon: Twitter,
  },
];

export function Footer() {
  return (
    <footer className="bg-secondary pt-20 pb-10 border-t border-accent-gold/10 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[3px] mithila-band opacity-60" aria-hidden />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-accent-gold to-transparent opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <span className="font-heading font-bold text-2xl tracking-wide text-white">
                MITHILA IDOL
              </span>
            </Link>
            <p className="text-accent-gold font-medium mb-6 tracking-widest text-sm uppercase">
              Culture • Music • Confidence
            </p>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              A regional digital talent platform created to discover, encourage, and promote hidden singing talent from Mithila and beyond.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-accent transition-colors text-sm font-medium"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Legal</h4>
            <ul className="space-y-4">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm font-medium"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Follow Us</h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-accent/20 hover:border-accent/50 transition-all"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/register"
                className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-primary to-accent text-white font-semibold text-sm hover:shadow-[0_0_15px_rgba(217,70,239,0.5)] transition-all"
              >
                Register Now
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">© 2026 Mithila Idol. All Rights Reserved.</p>
          <p className="text-gray-500 text-sm">Organized by: Sangeet Kala Utthan Sansthan</p>
        </div>
      </div>
    </footer>
  );
}
