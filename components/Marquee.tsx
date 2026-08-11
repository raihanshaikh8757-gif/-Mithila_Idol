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
    <div className="w-full bg-gradient-to-r from-primary-dark via-primary to-primary-dark py-6 overflow-hidden border-y border-accent/20">
      <div className="flex w-[200%] animate-[slide_30s_linear_infinite]">
        <div className="flex w-1/2 justify-around items-center">
          {items.map((item, idx) => (
            <div key={idx} className="flex items-center gap-4">
              <span className="text-accent-gold">✦</span>
              <span className="text-white font-medium text-lg whitespace-nowrap">{item}</span>
            </div>
          ))}
        </div>
        <div className="flex w-1/2 justify-around items-center">
          {items.map((item, idx) => (
            <div key={`clone-${idx}`} className="flex items-center gap-4">
              <span className="text-accent-gold">✦</span>
              <span className="text-white font-medium text-lg whitespace-nowrap">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
