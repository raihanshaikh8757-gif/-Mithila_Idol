'use client';

export function Marquee() {
  const items = [
    'Digital Singing Auditions',
    'Transparent Talent Selection',
    'Affordable Participation Fees',
    'Original Song Creation Opportunities',
    'Live Performance & Stage Exposure',
    'Cultural & Regional Talent Promotion',
    'No Binding Contracts',
    'Artist Creative Freedom',
  ];

  return (
    <div className="w-full bg-gradient-to-r from-primary-dark via-primary to-primary-dark py-6 border-y border-accent/20">
      <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center items-center gap-x-6 gap-y-3">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <span className="text-accent-gold">✦</span>
            <span className="text-white font-medium text-sm sm:text-base whitespace-nowrap">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
