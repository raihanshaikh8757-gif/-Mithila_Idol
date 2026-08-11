import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Journey } from '@/components/Journey';
import { Features } from '@/components/Features';
import { Marquee } from '@/components/Marquee';
import { Artists } from '@/components/Artists';
import { Events } from '@/components/Events';
import { TalentShow } from '@/components/TalentShow';
import { Culture } from '@/components/Culture';
import { Gallery } from '@/components/Gallery';
import { Testimonials } from '@/components/Testimonials';
import { FAQ } from '@/components/FAQ';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-bg-dark text-gray-100 flex flex-col relative overflow-hidden">
      <Navbar />
      <Hero />
      <About />
      <Journey />
      <Features />
      <Marquee />
      <Artists />
      <Events />
      <TalentShow />
      <Culture />
      <Gallery />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
