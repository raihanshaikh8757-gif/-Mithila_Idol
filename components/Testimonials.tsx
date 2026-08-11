'use client';

import { motion } from 'motion/react';
import { Quote } from 'lucide-react';
import { CulturalDivider } from '@/components/CulturalMotif';

type Review = {
  quote: string;
  name: string;
  role: string;
};

const column1: Review[] = [
  {
    quote: 'A fantastic platform that truly respects the artist and their craft. Highly recommended for any aspiring singer in the region.',
    name: 'Aarav Kumar',
    role: 'Season 1 Participant',
  },
  {
    quote: 'Registration simple tha aur selection process bilkul transparent laga. Confidence bohot badha.',
    name: 'Priya Sinha',
    role: 'Upcoming Artist',
  },
  {
    quote: 'Digital audition se ghar baithe stage tak ka chance mila. Mithila Idol truly supportive hai.',
    name: 'Rohit Jha',
    role: 'Folk Singer',
  },
  {
    quote: 'Judges ka feedback practical aur motivating tha. Real stage exposure milta hai yahan.',
    name: 'Ananya Mishra',
    role: 'College Performer',
  },
];

const column2: Review[] = [
  {
    quote: 'Mithila Idol provides the exact stage exposure needed to build confidence and kickstart a professional musical journey.',
    name: 'Ramesh Thakur',
    role: 'Vocal Coach',
  },
  {
    quote: 'Culture, music aur confidence — teenon ek saath dikhta hai is platform mein.',
    name: 'Sneha Kumari',
    role: 'Maithili Vocalist',
  },
  {
    quote: 'Affordable fee aur clear rules. Young singers ke liye best regional opportunity.',
    name: 'Vikash Yadav',
    role: 'Season Participant',
  },
  {
    quote: 'Team responsive hai aur artists ko genuinely promote karti hai. Highly recommended.',
    name: 'Neha Sharma',
    role: 'Independent Artist',
  },
];

const column3: Review[] = [
  {
    quote: 'The transparency and dedication of the organizing team makes this the best singing competition in Bihar.',
    name: 'Guest Judge Panel',
    role: 'Renowned Musician',
  },
  {
    quote: 'Mithila ki awaaz ko bada manch mil raha hai. Proud to be part of this journey.',
    name: 'Deepak Mandal',
    role: 'Regional Artist',
  },
  {
    quote: 'Live performance experience ne meri stage presence strong kar di.',
    name: 'Kavita Devi',
    role: 'Finalist',
  },
  {
    quote: 'No pressure contracts, full creative freedom. Artists ke liye sahi platform.',
    name: 'Aman Choudhary',
    role: 'Playback Aspirant',
  },
];

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="bg-bg-charcoal border border-white/5 p-6 sm:p-7 rounded-2xl relative shrink-0">
      <Quote className="absolute top-5 right-5 w-10 h-10 text-white/5" />

      <div className="flex items-center gap-1 text-accent-gold mb-4">
        {[...Array(5)].map((_, i) => (
          <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>

      <p className="text-gray-300 mb-6 italic relative z-10 leading-relaxed text-sm sm:text-base">
        &quot;{review.quote}&quot;
      </p>

      <div>
        <h4 className="font-bold text-white text-base sm:text-lg">{review.name}</h4>
        <p className="text-accent text-sm">{review.role}</p>
      </div>
    </div>
  );
}

function ReviewColumn({
  reviews,
  direction,
  duration,
}: {
  reviews: Review[];
  direction: 'up' | 'down';
  duration: number;
}) {
  const loop = [...reviews, ...reviews];

  return (
    <div className="relative h-[380px] sm:h-[520px] md:h-[640px] overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-16 z-10 bg-gradient-to-b from-bg-dark to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 z-10 bg-gradient-to-t from-bg-dark to-transparent" />

      <div
        className={`flex flex-col gap-5 ${
          direction === 'up' ? 'animate-review-up' : 'animate-review-down'
        }`}
        style={{ animationDuration: `${duration}s` }}
      >
        {loop.map((review, index) => (
          <ReviewCard key={`${review.name}-${index}`} review={review} />
        ))}
      </div>
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="py-24 bg-bg-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <CulturalDivider className="mb-6" />
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-white mb-4"
          >
            Artists Speak
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-hindi text-xl text-accent-gold"
          >
            कलाकारों की आवाज़
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          <ReviewColumn reviews={column1} direction="up" duration={28} />
          <div className="hidden md:block">
            <ReviewColumn reviews={column2} direction="down" duration={32} />
          </div>
          <div className="hidden md:block">
            <ReviewColumn reviews={column3} direction="up" duration={30} />
          </div>
        </div>
      </div>
    </section>
  );
}
